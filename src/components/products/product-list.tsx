"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { CircleAlert } from "lucide-react";
import { useEffect, useRef } from "react";

import { ProductCard } from "@/components/products/product-card";
import { ProductGrid } from "@/components/products/product-grid";
import { ProductListSkeleton } from "@/components/products/product-list-skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import type { ProductPage } from "@/server/products/list-products";
import { useTRPC } from "@/trpc/provider";

// Starts loading before the end of the list is on screen.
const AUTO_LOAD_MARGIN = "400px 0px";
const STALE_TIME_MS = 60_000;

/**
 * Product list with infinite scroll. `firstPage` comes ready from the server;
 * when the server could not load it, the browser tries again.
 */
export function ProductList({ firstPage }: { firstPage?: ProductPage }) {
  const trpc = useTRPC();
  const {
    data,
    error,
    errorUpdateCount,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useInfiniteQuery(
    trpc.products.infiniteQueryOptions(
      {},
      {
        getNextPageParam: (lastPage) => lastPage.nextCursor,
        initialData: firstPage && { pages: [firstPage], pageParams: [null] },
        staleTime: STALE_TIME_MS,
        // Refetching every loaded page on each focus would be wasteful.
        refetchOnWindowFocus: false,
        retry: 1,
      },
    ),
  );

  const listRef = useRef<HTMLElement>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLParagraphElement>(null);
  const isButtonFocused = useRef(false);

  // After a failure, only the button tries again.
  const canAutoLoad = hasNextPage && !isFetching && !isFetchNextPageError;

  useEffect(() => {
    if (!canAutoLoad || !loadMoreRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) fetchNextPage();
      },
      { rootMargin: AUTO_LOAD_MARGIN },
    );
    observer.observe(loadMoreRef.current);

    return () => observer.disconnect();
  }, [canAutoLoad, fetchNextPage]);

  // The button leaves the page with the last products. If it had the focus,
  // the message that takes its place receives it, so it is not lost.
  useEffect(() => {
    if (hasNextPage || !isButtonFocused.current) return;
    isButtonFocused.current = false;
    endRef.current?.focus();
  }, [hasNextPage]);

  async function retryFirstPage() {
    const { isSuccess } = await refetch();
    if (isSuccess) listRef.current?.focus();
  }

  const products = data?.pages.flatMap((page) => page.products) ?? [];
  const hasLoadedMore = (data?.pages.length ?? 0) > 1;
  const showNextPageError = isFetchNextPageError && !isFetchingNextPage;

  function getStatus() {
    if (isFetchingNextPage) return "Carregando mais produtos…";
    if (!hasLoadedMore || showNextPageError) return "";
    const total = `${products.length} produtos exibidos.`;
    return hasNextPage ? total : `${total} Fim da lista.`;
  }

  return (
    <section ref={listRef} tabIndex={-1} aria-label="Lista de produtos">
      {!data && errorUpdateCount === 0 && <ProductListSkeleton />}

      {!data && errorUpdateCount > 0 && (
        <div className="max-w-xl">
          {error && <LoadError />}
          <Button
            size="lg"
            className="mt-4 h-11 rounded-xl px-5 text-base"
            disabled={isFetching}
            focusableWhenDisabled
            onClick={retryFirstPage}
          >
            {isFetching ? "Carregando produtos…" : "Tentar novamente"}
          </Button>
        </div>
      )}

      {data && products.length === 0 && (
        <div className="max-w-xl rounded-2xl bg-accent p-6 sm:p-8">
          <h2 className="font-heading text-xl font-medium text-foreground">
            Nenhum produto cadastrado
          </h2>
          <p className="mt-2 text-base text-accent-foreground">
            Os produtos aparecem nesta página assim que são cadastrados.
          </p>
        </div>
      )}

      {products.length > 0 && (
        <ProductGrid>
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ProductGrid>
      )}

      {hasNextPage && (
        <div ref={loadMoreRef} className="mt-12 max-w-xl">
          {showNextPageError && <LoadError />}
          <Button
            variant="outline"
            size="lg"
            className="mt-4 h-11 rounded-xl px-5 text-base"
            disabled={isFetchingNextPage}
            focusableWhenDisabled
            onFocus={() => {
              isButtonFocused.current = true;
            }}
            onBlur={() => {
              isButtonFocused.current = false;
            }}
            onClick={() => fetchNextPage()}
          >
            {isFetchingNextPage
              ? "Carregando mais produtos…"
              : showNextPageError
                ? "Tentar novamente"
                : "Carregar mais produtos"}
          </Button>
        </div>
      )}

      {hasLoadedMore && !hasNextPage && (
        <p
          ref={endRef}
          tabIndex={-1}
          className="mt-12 w-fit text-base text-muted-foreground"
        >
          Todos os produtos foram exibidos.
        </p>
      )}

      {/* Status message (NBR 17225 5.13.8, WCAG 4.1.3): announces the loading
          without moving focus. It stays in the DOM so screen readers notice
          when its text changes. */}
      <output aria-live="polite" className="sr-only">
        {getStatus()}
      </output>
    </section>
  );
}

/** Fixed text: the message of a network failure would be in English. */
function LoadError() {
  return (
    <Alert variant="destructive">
      <CircleAlert aria-hidden="true" />
      <AlertTitle>Erro ao carregar os produtos</AlertTitle>
      <AlertDescription>
        Não foi possível carregar os produtos. Tente novamente em alguns
        instantes.
      </AlertDescription>
    </Alert>
  );
}
