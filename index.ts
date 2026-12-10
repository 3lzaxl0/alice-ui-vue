// Layouts
export { default as AliceDashboardLayout } from "./layouts/DashboardLayout/DashboardLayout.vue";
export { default as AliceListView } from "./layouts/ListView/ListView.vue";
export { default as AliceSearchList, type SearchListOption } from "./layouts/SearchList/SearchList.vue";

// Components - Button
export { default as AliceButton } from "./components/Button/Button.vue";

// Icons (Reusable Custom SVG Icons compatible with :icon prop)
export { AlicePdfIcon } from "./icons";

// Components - Input
export { default as AliceInput } from "./components/Input/Input.vue";
export { default as AliceCheckbox } from "./components/Checkbox/Checkbox.vue";
export { default as AliceRadio } from "./components/Radio/Radio.vue";
export { default as AliceSwitch } from "./components/Switch/Switch.vue";
export { default as AliceSlider } from "./components/Slider/Slider.vue";

// Components - Feedback
export { default as AliceBadge } from "./components/Badge/Badge.vue";
export { default as AliceTooltip } from "./components/Tooltip/Tooltip.vue";
export { default as AlicePopover } from "./components/Popover/Popover.vue";
export { default as AliceToast } from "./components/Toast/Toast.vue";
export { default as AliceDialog } from "./components/Dialog/Dialog.vue";
export { default as AliceActionDialog } from "./components/Dialog/ActionDialog.vue";
export { default as AliceDrawer } from "./components/Drawer/Drawer.vue";
export { default as AliceFormDrawer } from "./components/Drawer/FormDrawer.vue";
export { default as AliceBanner } from "./components/Banner/Banner.vue";
export { default as AliceLoading } from "./components/Loading/Loading.vue";
export { default as AliceProgress } from "./components/Progress/Progress.vue";
export { default as AliceEntityCard } from "./components/EntityCard/EntityCard.vue";
import {
  useToast as useToastHook,
  addAliceToast as addAliceToastFn
} from "./components/Toast/useToast";
export const useAliceToast = useToastHook;
export const addAliceToast = addAliceToastFn;

// Components - Table
export { default as AliceTable } from "./components/Table/Table.vue";
export { default as AliceSteps, type StepItem } from "./components/Steps/Steps.vue";

// Components - Navigation
export { default as AliceLabel } from "./components/Label/Label.vue";
export { default as AliceSidebar } from "./components/Sidebar/Sidebar.vue";
export { default as AliceSidebarItem } from "./components/Sidebar/SidebarItem.vue";
export { default as AliceSidebarGroup } from "./components/Sidebar/SidebarGroup.vue";
export { default as AliceWelcome } from "./components/Welcome/Welcome.vue";
export { default as AliceWelcomeItem } from "./components/Welcome/WelcomeItem.vue";
export { default as AliceUnauthorized } from "./components/Unauthorized/Unauthorized.vue";

// Components - Layout
export { default as AliceLayout } from "./components/Layout/Layout.vue";
export { default as AliceView } from "./components/View/View.vue";
export { default as AliceContainer } from "./components/Container/Container.vue";
export { default as AliceFilterPanel } from "./components/FilterPanel/FilterPanel.vue";
export { default as AlicePageHeader } from "./components/PageHeader/PageHeader.vue";
export { default as AlicePanel } from "./components/Panel/Panel.vue";
export { default as AliceCard } from "./components/Card/Card.vue";
export { default as AliceText } from "./components/Text/Text.vue";
export { default as AliceSectionHeader } from "./components/SectionHeader/SectionHeader.vue";
export { default as AliceActivityItem } from "./components/ActivityItem/ActivityItem.vue";
export { default as AliceDataList, type DataListItem } from "./components/DataList/DataList.vue";
export { default as AliceNote } from "./components/Note/Note.vue";
export { default as AliceDivider } from "./components/Divider/Divider.vue";
export { default as AliceEmpty } from "./components/Empty/Empty.vue";
export { default as AliceListBrowser } from "./components/ListBrowser/ListBrowser.vue";
export { default as AliceColorSwatch } from "./components/ColorSwatch/ColorSwatch.vue";
export { default as AliceChip } from "./components/Chip/Chip.vue";
export { default as AliceIconInfo } from "./components/IconInfo/IconInfo.vue";
export { default as AliceGrid } from "./components/Grid/Grid.vue";
export { default as AliceGridItem } from "./components/Grid/GridItem.vue";
export { default as AliceRow } from "./components/Row/Row.vue";
export { default as AliceCol } from "./components/Row/Col.vue";
export { default as AliceFlex } from "./components/Flex/Flex.vue";
export { default as AliceStatBar } from "./components/StatBar/StatBar.vue";
export { default as AliceStat } from "./components/Stat/Stat.vue";
export { default as AliceIcon } from "./components/Icon/Icon.vue";
export { default as AliceCarousel } from "./components/Carousel/Carousel.vue";
export { default as AliceCarouselItem } from "./components/Carousel/CarouselItem.vue";
export { default as AliceUnderConstruction } from "./components/UnderConstruction/UnderConstruction.vue";
export { default as AliceThemeProvider } from "./components/ThemeProvider/ThemeProvider.vue";
export { default as AliceThemeToggle } from "./components/ThemeToggle/ThemeToggle.vue";
export { default as AliceColorPicker } from "./components/ColorPicker/ColorPicker.vue";
export { default as AliceThemeColorPicker } from "./components/ThemeColorPicker/ThemeColorPicker.vue";
export { default as AliceSegmentedControl } from "./components/SegmentedControl/SegmentedControl.vue";
export { default as AliceImageUpload } from "./components/ImageUpload/ImageUpload.vue";
export { default as AliceImage } from "./components/Image/Image.vue";
export { default as AliceImagePreview } from "./components/ImagePreview/ImagePreview.vue";

// Components - Advanced Input
export { default as AliceSearchInput } from "./components/SearchInput/SearchInput.vue";
export { default as AliceMultiSelect } from "./components/MultiSelect/MultiSelect.vue";
export { default as AliceSelect } from "./components/Select/Select.vue";
export { default as AliceDropdownMenu } from "./components/DropdownMenu/DropdownMenu.vue";
export { default as AliceContextMenu, type ContextMenuOption } from "./components/ContextMenu/ContextMenu.vue";
export { default as AliceDatePicker } from "./components/DatePicker/DatePicker.vue";
export { default as AliceDateRangePicker } from "./components/DatePicker/DateRangePicker.vue";
export { default as AliceCalendar } from "./components/Calendar/Calendar.vue";
export { default as AliceCalendarRange } from "./components/Calendar/CalendarRange.vue";
export { default as AliceSignature } from "./components/Signature/Signature.vue";

// Utils
export * from "./types";
export {
  getLocalDateString,
  formatDate,
  getMonthName,
  toGraphQLDateTime,
} from "./utils/date";
export { formatCurrency } from "./utils/currency";
export {
  injectThemeScale,
  hexToHsl,
  generateScale,
} from "./utils/theme";
export {
  aliceStorage,
  configureAliceStorage,
  type AliceStorageOptions,
} from "./utils/storage";
export { useTheme } from "./composables/useTheme";
export { usePageHeader } from "./composables/usePageHeader";
export { useAlicePageRefresh } from "./composables/useAlicePageRefresh";
export { useClipboard } from "./composables/useClipboard";
export { useDialogStack } from "./composables/useDialogStack";
export { useSequentialLoader, type LoaderStep, type SequentialLoaderOptions } from "./composables/useSequentialLoader";

// Component Metadata Registry
import { buttonMeta } from "./components/Button/Button.meta";
import { badgeMeta } from "./components/Badge/Badge.meta";
import { tooltipMeta } from "./components/Tooltip/Tooltip.meta";
import { popoverMeta } from "./components/Popover/Popover.meta";
import { cardMeta } from "./components/Card/Card.meta";
import { textMeta } from "./components/Text/Text.meta";
import { switchMeta } from "./components/Switch/Switch.meta";
import { dividerMeta } from "./components/Divider/Divider.meta";
import { emptyMeta } from "./components/Empty/Empty.meta";
import { iconInfoMeta } from "./components/IconInfo/IconInfo.meta";
import { iconMeta } from "./components/Icon/Icon.meta";
import { gridMeta } from "./components/Grid/Grid.meta";
import { statMeta } from "./components/Stat/Stat.meta";
import { statBarMeta } from "./components/StatBar/StatBar.meta";
import { carouselMeta } from "./components/Carousel/Carousel.meta";
import { checkboxMeta } from "./components/Checkbox/Checkbox.meta";
import { inputMeta } from "./components/Input/Input.meta";
import { radioMeta } from "./components/Radio/Radio.meta";
import { selectMeta } from "./components/Select/Select.meta";
import { multiSelectMeta } from "./components/MultiSelect/MultiSelect.meta";
import { searchInputMeta } from "./components/SearchInput/SearchInput.meta";
import { datePickerMeta } from "./components/DatePicker/DatePicker.meta";
import { dateRangePickerMeta } from "./components/DatePicker/DateRangePicker.meta";
import { dropdownMenuMeta } from "./components/DropdownMenu/DropdownMenu.meta";
import { calendarMeta } from "./components/Calendar/Calendar.meta";
import { segmentedControlMeta } from "./components/SegmentedControl/SegmentedControl.meta";
import { contextMenuMeta } from "./components/ContextMenu/ContextMenu.meta";
import { imageUploadMeta } from "./components/ImageUpload/ImageUpload.meta";
import { signatureMeta } from "./components/Signature/Signature.meta";
import { noteMeta } from "./components/Note/Note.meta";
import { stepsMeta } from "./components/Steps/Steps.meta";
import { activityItemMeta } from "./components/ActivityItem/ActivityItem.meta";
import { welcomeMeta } from "./components/Welcome/Welcome.meta";
import { welcomeItemMeta } from "./components/Welcome/WelcomeItem.meta";
import { underConstructionMeta } from "./components/UnderConstruction/UnderConstruction.meta";
import { unauthorizedMeta } from "./components/Unauthorized/Unauthorized.meta";
import { entityCardMeta } from "./components/EntityCard/EntityCard.meta";
import { sectionHeaderMeta } from "./components/SectionHeader/SectionHeader.meta";
import { tableMeta } from "./components/Table/Table.meta";
import { flexMeta } from "./components/Flex/Flex.meta";
import { dataListMeta } from "./components/DataList/DataList.meta";
import { filterPanelMeta } from "./components/FilterPanel/FilterPanel.meta";
import { panelMeta } from "./components/Panel/Panel.meta";
import { listViewMeta } from "./layouts/ListView/ListView.meta.ts";
import { searchListMeta } from "./layouts/SearchList/SearchList.meta.ts";
import { layoutMeta } from "./components/Layout/Layout.meta";
import { containerMeta } from "./components/Container/Container.meta";
import { sidebarMeta } from "./components/Sidebar/Sidebar.meta";
import { pageHeaderMeta } from "./components/PageHeader/PageHeader.meta";
import { dashboardLayoutMeta } from "./layouts/DashboardLayout/DashboardLayout.meta.ts";
import { toastMeta } from "./components/Toast/Toast.meta";
import { imageMeta } from "./components/Image/Image.meta";
import { imagePreviewMeta } from "./components/ImagePreview/ImagePreview.meta";
import { sliderMeta } from "./components/Slider/Slider.meta";
import { bannerMeta } from "./components/Banner/Banner.meta";
import { loadingMeta } from "./components/Loading/Loading.meta";
import { progressMeta } from "./components/Progress/Progress.meta";
import { themeToggleMeta } from "./components/ThemeToggle/ThemeToggle.meta";
import { colorPickerMeta } from "./components/ColorPicker/ColorPicker.meta";
import { themeColorPickerMeta } from "./components/ThemeColorPicker/ThemeColorPicker.meta";
import { chipMeta } from "./components/Chip/Chip.meta";
import { colorSwatchMeta } from "./components/ColorSwatch/ColorSwatch.meta";
import { listBrowserMeta } from "./components/ListBrowser/ListBrowser.meta";
import { dialogMeta } from "./components/Dialog/Dialog.meta";
import { drawerMeta } from "./components/Drawer/Drawer.meta";

export { default as AliceCodeBlock } from "./components/CodeBlock/CodeBlock.vue";

export const ALICE_COMPONENT_METAS = [
  buttonMeta,
  badgeMeta,
  tooltipMeta,
  popoverMeta,
  cardMeta,
  textMeta,
  dividerMeta,
  switchMeta,
  emptyMeta,
  iconInfoMeta,
  iconMeta,
  gridMeta,
  statMeta,
  statBarMeta,
  carouselMeta,
  checkboxMeta,
  inputMeta,
  radioMeta,
  selectMeta,
  multiSelectMeta,
  searchInputMeta,
  datePickerMeta,
  dateRangePickerMeta,
  dropdownMenuMeta,
  calendarMeta,
  segmentedControlMeta,
  contextMenuMeta,
  imageUploadMeta,
  signatureMeta,
  noteMeta,
  stepsMeta,
  activityItemMeta,
  welcomeMeta,
  welcomeItemMeta,
  underConstructionMeta,
  unauthorizedMeta,
  entityCardMeta,
  sectionHeaderMeta,
  tableMeta,
  flexMeta,
  dataListMeta,
  filterPanelMeta,
  panelMeta,
  listViewMeta,
  searchListMeta,
  layoutMeta,
  containerMeta,
  sidebarMeta,
  pageHeaderMeta,
  dashboardLayoutMeta,
  toastMeta,
  imageMeta,
  imagePreviewMeta,
  sliderMeta,
  bannerMeta,
  loadingMeta,
  progressMeta,
  themeToggleMeta,
  colorPickerMeta,
  themeColorPickerMeta,
  chipMeta,
  colorSwatchMeta,
  listBrowserMeta,
  dialogMeta,
  drawerMeta,
];

