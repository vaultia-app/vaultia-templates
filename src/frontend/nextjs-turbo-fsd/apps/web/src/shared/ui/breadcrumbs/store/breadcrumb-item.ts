/** One step of the trail. The last item is the current page and has no `href`. */
export interface BreadcrumbItem {
  label: string;
  href?: string;
}
