import { Suspense } from "react";
import { FeedSortTabs } from "../../components/feed/feed-sort-tabs";
import { PostCard } from "../../components/feed/post-card";
import { RightTrending } from "../../components/layout/right-trending";
import { getSessionUser } from "../../lib/auth";
import {
  batchAuthorsForIds,
  listPostsSorted,
  listTags,
} from "../../lib/db/queries";
import { getTrendingToday } from "../../lib/trending";
import { FeedSort } from "../../lib/types";

type SearchParams = Promise<{ sort?: string; tag?: string }>;

export default function Home({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const trending = getTrendingToday();

  return (
    <div className="flex gap-8">
      <div className="min-w-0 flex-1">
        <Suspense fallback={<FeedSkeleton />}>
          <Feed searchParams={searchParams} />
        </Suspense>
      </div>
      <aside className="hidden w-72 shrink-0 space-y-6 lg:block">
        <RightTrending items={trending} />
        {/* <RightTopTags /> */}
      </aside>
    </div>
  );
}

async function Feed({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const sortRaw = sp.sort;
  const sort: FeedSort =
    sortRaw === "new" || sortRaw === "top" ? sortRaw : "hot";

  const tagFilter = sp.tag?.toLowerCase();

  const sessionUser = await getSessionUser();
  const [rows, tags] = await Promise.all([
    listPostsSorted(sort, tagFilter, sessionUser?.id),
    listTags(),
  ]);
  const tagMap = new Map(tags.map((t) => [t.slug, t]));

  const authorIds = [...new Set(rows.map((r) => r.post.authorId))];
  const authorById = await batchAuthorsForIds(authorIds);
  if (sessionUser && authorById.has(sessionUser.id)) {
    authorById.set(sessionUser.id, sessionUser);
  }

  return (
    <>
      <FeedSortTabs current={sort} tag={tagFilter} />
      <div className="space-y-4">
        {rows.map((row) => {
          const author = authorById.get(row.post.authorId);
          if (!author) return null;
          return (
            <PostCard
              key={row.post.id}
              post={row.post}
              author={author}
              tagsBySlug={tagMap}
              score={row.score}
              userVote={row.userVote}
            />
          );
        })}
        {rows.length === 0 && (
          <p className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            No posts match this filter.
          </p>
        )}
      </div>
    </>
  );
}

function FeedSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="h-32 animate-pulse rounded-xl border border-border bg-card"
        />
      ))}
    </div>
  );
}