import { type Ref } from 'vue'
import ExcelJS from 'exceljs'
import { saveAs } from 'file-saver'
import type { Column } from '../../../types'

const HEADER_BORDER: Partial<ExcelJS.Borders> = {
  top: { style: 'thin', color: { argb: 'FFCCCCCC' } },
  left: { style: 'thin', color: { argb: 'FFCCCCCC' } },
  bottom: { style: 'thin', color: { argb: 'FFCCCCCC' } },
  right: { style: 'thin', color: { argb: 'FFCCCCCC' } },
}

export function useTableExport<T>(
  data: Ref<T[]>,
  columns: Ref<Column<T>[]>,
  tableId: Ref<string | undefined>,
  groupBy?: Ref<string | undefined>,
) {
  const exportToExcel = async () => {
    try {
      const exportColumns = columns.value.filter((col) => !col.hidden && col.key !== 'actions')
      const hasGroups = exportColumns.some((col) => !!col.group?.trim())
      const headerRowCount = hasGroups ? 2 : 1

      // 1. Create Workbook and Worksheet
      const workbook = new ExcelJS.Workbook()
      workbook.creator = 'AliceUI Export'
      workbook.created = new Date()

      const sheetName = tableId.value ? `Export_${tableId.value}` : 'Export'
      const worksheet = workbook.addWorksheet(sheetName, {
        views: [{ state: 'frozen', ySplit: headerRowCount }],
      })

      // 2. Setup Columns (keys, widths, formats)
      worksheet.columns = exportColumns.map((col) => {
        const isDateColumn = col.type === 'date' || !!col.dateFormat
        let numFmt: string | undefined = undefined
        if (isDateColumn) {
          numFmt =
            col.dateFormat === 'short' || col.dateFormat === 'raw'
              ? 'dd/mm/yyyy'
              : 'dd/mm/yyyy hh:mm'
        }

        return {
          header: hasGroups
            ? String(col.group?.trim() || col.header || col.key)
            : String(col.header || col.key),
          key: String(col.key),
          width: isDateColumn ? 22 : 18,
          style: numFmt ? { numFmt } : undefined,
        }
      })

      // 2b. If grouped headers exist, add sub-header row (Row 2) and merge contiguous group cells
      if (hasGroups) {
        const subHeaderValues = exportColumns.map((col) => String(col.header || col.key))
        worksheet.addRow(subHeaderValues)

        let idx = 0
        while (idx < exportColumns.length) {
          const col = exportColumns[idx]!
          const groupName = col.group?.trim()
          const excelColStart = idx + 1

          if (!groupName) {
            // Merge vertically across Row 1 and Row 2 for ungrouped columns
            worksheet.mergeCells(1, excelColStart, 2, excelColStart)
            idx++
            continue
          }

          let endIdx = idx
          while (
            endIdx + 1 < exportColumns.length &&
            exportColumns[endIdx + 1]?.group?.trim() === groupName
          ) {
            endIdx++
          }

          const excelColEnd = endIdx + 1
          if (excelColEnd > excelColStart) {
            worksheet.mergeCells(1, excelColStart, 1, excelColEnd)
          }

          idx = endIdx + 1
        }
      }

      // 3. Add Data Rows (with optional section group rows)
      const appendRowItem = (row: T) => {
        const rowData: Record<string, unknown> = {}
        exportColumns.forEach((col) => {
          const rowRecord = row as Record<string, unknown>
          let value = rowRecord[col.key as string]
          const isDateColumn = col.type === 'date' || !!col.dateFormat

          if (isDateColumn && typeof value === 'string' && value.trim() !== '') {
            const parsedDate = new Date(value)
            if (!isNaN(parsedDate.getTime())) {
              value = parsedDate
            }
          } else if (col.formatter && typeof col.formatter === 'function') {
            value = col.formatter(value)

            if (typeof value === 'object' && value !== null && !(value instanceof Date)) {
              value = rowRecord[col.key as string]
            }
          }

          rowData[String(col.key)] = value
        })
        worksheet.addRow(rowData)
      }

      const groupByKey = groupBy?.value ? String(groupBy.value).trim() : ''
      if (groupByKey && exportColumns.length > 0) {
        const buckets = new Map<string, T[]>()
        for (const row of data.value) {
          const rawGroup = (row as Record<string, unknown>)[groupByKey]
          const label = rawGroup !== null && rawGroup !== undefined ? String(rawGroup) : ''
          let list = buckets.get(label)
          if (!list) {
            list = []
            buckets.set(label, list)
          }
          list.push(row)
        }

        for (const [groupLabel, groupItems] of buckets.entries()) {
          const sectionRow = worksheet.addRow([groupLabel || 'Sin grupo'])
          if (exportColumns.length > 1) {
            worksheet.mergeCells(
              sectionRow.number,
              1,
              sectionRow.number,
              exportColumns.length,
            )
          }
          sectionRow.font = { bold: true, color: { argb: 'FF1E293B' } }
          for (let c = 1; c <= exportColumns.length; c++) {
            const cell = sectionRow.getCell(c)
            cell.fill = {
              type: 'pattern',
              pattern: 'solid',
              fgColor: { argb: 'FFF1F5F9' },
            }
            cell.border = HEADER_BORDER
          }

          groupItems.forEach(appendRowItem)
        }
      } else {
        data.value.forEach(appendRowItem)
      }

      // 4. Style Header Row(s)
      for (let r = 1; r <= headerRowCount; r++) {
        const hRow = worksheet.getRow(r)
        hRow.font = { bold: true, color: { argb: 'FF000000' } }

        for (let c = 1; c <= exportColumns.length; c++) {
          const cell = hRow.getCell(c)
          cell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: hasGroups && r === 1 ? 'FFE8EEF5' : 'FFFFF2CC' },
          }
          cell.alignment = {
            horizontal: 'center',
            vertical: 'middle',
          }
          cell.border = HEADER_BORDER
        }
      }

      // 5. Enable AutoFilter on leaf header row
      if (exportColumns.length > 0) {
        worksheet.autoFilter = {
          from: { row: headerRowCount, column: 1 },
          to: { row: headerRowCount, column: exportColumns.length },
        }
      }

      // 6. Generate File and Trigger Download
      const buffer = await workbook.xlsx.writeBuffer()
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      })

      const fileName = `${sheetName}_${new Date().toISOString().split('T')[0]}.xlsx`
      saveAs(blob, fileName)

      return true
    } catch (error) {
      console.error('Error exporting to Excel:', error)
      return false
    }
  }

  return {
    exportToExcel,
  }
}
