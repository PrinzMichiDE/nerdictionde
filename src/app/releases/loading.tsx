import { ListPageSkeleton } from "@/components/loading/LoadingSkeletons";

export default function ReleasesLoading() {
  return <ListPageSkeleton itemCount={10} columns={{ base: 1, md: 2, lg: 3 }} />;
}