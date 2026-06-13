import {
  Component,
  Suspense,
  createElement,
  type ComponentType,
  type ErrorInfo,
  type LazyExoticComponent,
  type ReactNode,
} from "react";
import { Skeleton } from "@repo/ui";
import ClientOnly from "@/components/ClientOnly";

type FederatedPageProps<P extends object> = {
  component: ComponentType<P> | LazyExoticComponent<ComponentType<P>>;
  props?: P;
  fallback?: ReactNode;
  label?: string;
};

type ErrorBoundaryState = {
  error: Error | null;
};

type ErrorBoundaryProps = {
  children: ReactNode;
  label?: string;
};

class FederatedErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Federated module failed to load", this.props.label, error, info);
  }

  render(): ReactNode {
    if (this.state.error) {
      return (
        <div
          className="rounded-lg border border-red-200 bg-red-50 p-6"
          role="alert"
        >
          <h2 className="font-semibold text-red-900">Failed to load module</h2>
          {this.props.label ? (
            <p className="mt-1 text-sm text-red-700">{this.props.label}</p>
          ) : null}
          <p className="mt-2 text-sm text-red-600">{this.state.error.message}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

function DefaultFallback(): ReactNode {
  return (
    <div className="space-y-4 p-6">
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-48 w-full" />
    </div>
  );
}

export default function FederatedPage<P extends object>({
  component: Remote,
  props,
  fallback,
  label,
}: FederatedPageProps<P>): ReactNode {
  const resolvedProps = (props ?? {}) as object;
  const resolvedFallback = fallback ?? <DefaultFallback />;
  const ResolvedRemote = Remote as ComponentType<object>;

  return (
    <ClientOnly fallback={resolvedFallback}>
      <FederatedErrorBoundary label={label}>
        <Suspense fallback={resolvedFallback}>
          {createElement(ResolvedRemote, resolvedProps)}
        </Suspense>
      </FederatedErrorBoundary>
    </ClientOnly>
  );
}
