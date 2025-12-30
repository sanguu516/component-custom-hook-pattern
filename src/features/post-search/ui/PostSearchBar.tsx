import React from "react";
import { Input, Button } from "@/shared/ui";

interface PostSearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
  onSearch: () => void;
  isLoading?: boolean;
}

export const PostSearchBar: React.FC<PostSearchBarProps> = ({
  query,
  onQueryChange,
  onSearch,
  isLoading,
}) => {
  return (
    <div className="flex w-full max-w-sm items-center space-x-2">
      <Input
        type="text"
        placeholder="Search posts..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
      />
      <Button onClick={onSearch} isLoading={isLoading}>
        Search
      </Button>
    </div>
  );
};
