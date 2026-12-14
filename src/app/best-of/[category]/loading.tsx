import { ListPageSkeleton } from "@/components/loading/LoadingSkeletons";

export default function BestOfCategoryLoading() {
  return <ListPageSkeleton itemCount={12} columns={{ base: 1, md: 2, lg: 3, xl: 4 }} />;
}