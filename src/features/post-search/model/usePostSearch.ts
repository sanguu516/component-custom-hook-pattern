import { useState, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { postQueries, PostSearchParams } from "@/entities/post";

export const usePostSearch = (
  initialParams: PostSearchParams = { query: "", page: 1 }
) => {
  const [tempParams, setTempParams] = useState<PostSearchParams>(initialParams);
  const [appliedParams, setAppliedParams] =
    useState<PostSearchParams>(initialParams);

  const { data, isLoading, isError, refetch } = useQuery(
    postQueries.list(appliedParams)
  );

  const handleQueryChange = (query: string) => {
    setTempParams((prev) => ({ ...prev, query }));
  };

  const handlePageChange = (page: number) => {
    setTempParams((prev) => ({ ...prev, page }));
    setAppliedParams((prev) => ({ ...prev, page }));
  };

  const handleSearch = useCallback(() => {
    if (JSON.stringify(tempParams) === JSON.stringify(appliedParams)) {
      refetch();
    } else {
      setAppliedParams({ ...tempParams, page: 1 });
      setTempParams((prev) => ({ ...prev, page: 1 }));
    }
  }, [tempParams, appliedParams, refetch]);

  return {
    // State
    tempParams,
    appliedParams,
    posts: data?.posts ?? [],
    totalCount: data?.totalCount ?? 0,
    isLoading,
    isError,

    // Actions
    handleQueryChange,
    handlePageChange,
    handleSearch,
  };
};
