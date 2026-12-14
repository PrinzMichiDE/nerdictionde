import { ListPageSkeleton } from "@/components/loading/LoadingSkeletons";

export default function StreamingToolsLoading() {
  return <ListPageSkeleton itemCount={5} columns={{ base: 1, md: 2, lg: 3 }} />;
}