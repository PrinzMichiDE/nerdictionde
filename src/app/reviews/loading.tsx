import { ListPageSkeleton } from "@/components/loading/LoadingSkeletons";

export default function ReviewsLoading() {
  return <ListPageSkeleton itemCount={9} columns={{ base: 1, md: 2, lg: 3 }} />;
}