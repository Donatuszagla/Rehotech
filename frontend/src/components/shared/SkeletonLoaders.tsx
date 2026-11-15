import React from 'react';

/**
 * Skeleton wireframe placeholder for CourseCard
 */
export const CourseCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col justify-between shadow-sm animate-pulse">
      {/* Skeleton Image */}
      <div className="h-44 w-full skeleton-shimmer relative">
        <div className="absolute top-3 left-3 w-20 h-5 bg-gray-300/60 rounded" />
        <div className="absolute top-3 right-3 w-16 h-5 bg-gray-300/60 rounded" />
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Title line */}
          <div className="h-5 bg-gray-200 rounded w-4/5 skeleton-shimmer" />
          {/* Subtitle / summary lines */}
          <div className="h-3.5 bg-gray-100 rounded w-full skeleton-shimmer" />
          <div className="h-3.5 bg-gray-100 rounded w-5/6 skeleton-shimmer" />
        </div>

        {/* Feature lines */}
        <div className="space-y-2 py-2 border-t border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 rounded-full bg-gray-200 shrink-0" />
            <div className="h-3 bg-gray-100 rounded w-3/4 skeleton-shimmer" />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 rounded-full bg-gray-200 shrink-0" />
            <div className="h-3 bg-gray-100 rounded w-2/3 skeleton-shimmer" />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 rounded-full bg-gray-200 shrink-0" />
            <div className="h-3 bg-gray-100 rounded w-4/5 skeleton-shimmer" />
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-2">
          <div className="space-y-1">
            <div className="h-3 bg-gray-100 rounded w-12" />
            <div className="h-6 bg-gray-200 rounded w-24 skeleton-shimmer" />
          </div>
          <div className="h-9 bg-gray-300 rounded w-28 skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
};

/**
 * Skeleton wireframe placeholder for PackageCard / PackageTable
 */
export const PackageCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col justify-between shadow-sm space-y-4 animate-pulse">
      <div className="space-y-3">
        {/* Tier badge & title */}
        <div className="flex justify-between items-center">
          <div className="h-5 bg-gray-200 rounded w-1/2 skeleton-shimmer" />
          <div className="h-4 bg-gray-200 rounded w-14 skeleton-shimmer" />
        </div>

        {/* Price */}
        <div className="h-8 bg-gray-300 rounded w-32 skeleton-shimmer" />
        <div className="h-3 bg-gray-100 rounded w-3/4 skeleton-shimmer" />

        {/* Checklist */}
        <div className="space-y-2.5 pt-4 border-t border-gray-100">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-2.5">
              <div className="w-4 h-4 rounded-full bg-gray-200 shrink-0" />
              <div className="h-3 bg-gray-100 rounded w-full skeleton-shimmer" />
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4">
        <div className="h-10 bg-gray-200 rounded-md w-full skeleton-shimmer" />
      </div>
    </div>
  );
};

export const PackageTableSkeleton: React.FC = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm animate-pulse">
      <div className="h-14 bg-gray-50 border-b border-gray-200 flex items-center px-6 gap-6">
        <div className="h-4 bg-gray-200 rounded w-1/4 skeleton-shimmer" />
        <div className="h-4 bg-gray-200 rounded w-1/6 skeleton-shimmer" />
        <div className="h-4 bg-gray-200 rounded w-1/6 skeleton-shimmer" />
        <div className="h-4 bg-gray-200 rounded w-24 ml-auto skeleton-shimmer" />
      </div>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <div key={i} className="h-16 border-b border-gray-100 flex items-center px-6 gap-6">
          <div className="h-4 bg-gray-200 rounded w-1/3 skeleton-shimmer" />
          <div className="h-4 bg-gray-100 rounded w-1/6 skeleton-shimmer" />
          <div className="h-5 bg-gray-200 rounded w-1/6 skeleton-shimmer" />
          <div className="h-9 bg-gray-200 rounded w-28 ml-auto skeleton-shimmer" />
        </div>
      ))}
    </div>
  );
};

/**
 * Skeleton wireframe for FAQ Items
 */
export const FAQItemSkeleton: React.FC = () => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white space-y-2 shadow-sm">
      <div className="flex justify-between items-center">
        <div className="h-4 bg-gray-200 rounded w-3/4 skeleton-shimmer" />
        <div className="w-5 h-5 rounded-full bg-gray-200 skeleton-shimmer" />
      </div>
    </div>
  );
};

/**
 * Skeleton wireframe for Division Cards on HubHome
 */
export const DivisionCardSkeleton: React.FC = () => {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden flex flex-col justify-between shadow-sm bg-white">
      <div className="h-40 bg-gray-200 skeleton-shimmer relative" />
      <div className="p-6 space-y-3">
        <div className="h-5 bg-gray-200 rounded w-2/3 skeleton-shimmer" />
        <div className="h-3.5 bg-gray-100 rounded w-full skeleton-shimmer" />
        <div className="h-3.5 bg-gray-100 rounded w-4/5 skeleton-shimmer" />
      </div>
      <div className="p-6 pt-0">
        <div className="h-9 bg-gray-200 rounded w-28 skeleton-shimmer" />
      </div>
    </div>
  );
};
