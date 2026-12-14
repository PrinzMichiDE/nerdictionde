import { ListPageSkeleton } from "@/components/loading/LoadingSkeletons";

export default function BestOfLoading() {
  return <ListPageSkeleton itemCount={8} columns={{ base: 1, md: 2, lg: 4 }} />;
}