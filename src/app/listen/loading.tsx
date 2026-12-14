import { ListPageSkeleton } from "@/components/loading/LoadingSkeletons";

export default function ListenLoading() {
  return <ListPageSkeleton itemCount={6} columns={{ base: 1, md: 2, lg: 3 }} />;
}