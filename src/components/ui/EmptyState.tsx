import { AlertCircle, FileText, RefreshCw } from "lucide-react";

interface EmptyStateProps {
  /** The type of empty state to display */
  type: "loading" | "error" | "empty";
  /** Optional custom title to override the default title */
  title?: string;
  /** Optional custom description to override the default description */
  description?: string;
  /** Optional error message to display when type is "error" */
  errorMessage?: string;
}

/**
 * EmptyState Component
 *
 * A versatile component that displays different states of empty content:
 * - Loading: Shows a spinning icon with loading message
 * - Error: Shows an error icon with error message
 * - Empty: Shows a file icon with empty state message
 *
 * @example
 * // Basic usage
 * <EmptyState type="loading" />
 *
 * @example
 * // Custom error state
 * <EmptyState
 *   type="error"
 *   title="Connection Failed"
 *   errorMessage="Unable to connect to the server"
 * />
 *
 * @example
 * // Custom empty state
 * <EmptyState
 *   type="empty"
 *   title="No Users"
 *   description="Start by creating your first user"
 * />
 */
export function EmptyState({
  type,
  title,
  description,
  errorMessage
}: EmptyStateProps) {
  const getIcon = () => {
    switch (type) {
      case "loading":
        return <RefreshCw className="h-8 w-8 animate-spin text-gray-400" />;
      case "error":
        return <AlertCircle className="h-8 w-8 text-red-500" />;
      case "empty":
        return <FileText className="h-8 w-8 text-gray-400" />;
    }
  };

  const getTitle = () => {
    if (title) return title;
    switch (type) {
      case "loading":
        return "Loading...";
      case "error":
        return "Error loading data";
      case "empty":
        return "No data found";
    }
  };

  const getDescription = () => {
    if (description) return description;
    switch (type) {
      case "loading":
        return "Please wait while we fetch the data";
      case "error":
        return errorMessage || "Please try again later";
      case "empty":
        return "Get started by adding new data";
    }
  };

  const getTooltipMessage = () => {
    switch (type) {
      case "loading":
        return "Example: Loading user data, please wait...";
      case "error":
        return "Example: Failed to load user data. Check your connection and try again.";
      case "empty":
        return "Example: No users found. Click 'Add User' to create your first user.";
    }
  };

  return (
    <div
      className="flex h-40 items-center justify-center"
      title={getTooltipMessage()}
    >
      <div className="flex flex-col items-center gap-2">
        {getIcon()}
        <p className="text-sm text-gray-500">{getTitle()}</p>
        <p className="text-xs text-gray-400">{getDescription()}</p>
      </div>
    </div>
  );
}
