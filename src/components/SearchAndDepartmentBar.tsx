import { Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import { DEPARTMENTS } from '../data/catalog';
import { DepartmentId, FilterState, SortOption } from '../types/store';

interface SearchAndDepartmentBarProps {
  filters: FilterState;
  departmentCounts: Record<DepartmentId | 'all', number>;
  resultCount: number;
  favoritesCount: number;
  onChangeDepartment: (dept: DepartmentId | 'all') => void;
  onChangeSearch: (query: string) => void;
  onChangeSort: (sort: SortOption) => void;
  onToggleFavoritesOnly: () => void;
  onResetFilters: () => void;
}

export function SearchAndDepartmentBar({
  filters,
  departmentCounts,
  resultCount,
  favoritesCount,
  onChangeDepartment,
  onChangeSearch,
  onChangeSort,
  onToggleFavoritesOnly,
  onResetFilters,
}: SearchAndDepartmentBarProps) {
  const hasActiveFilters =
    filters.department !== 'all' ||
    filters.searchQuery.trim().length > 0 ||
    filters.favoritesOnly;

  return (
    <div className="space-y-5">
      {/* Row 1: Amazon-style Search & Product Code Lookup + Sort Controls */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          {/* Search Input (by Name or Exact Product Code) */}
          <div className="relative flex-1">
            <label htmlFor="store-search-input" className="sr-only">
              ابحث باسم المنتج أو كود المنتج
            </label>
            <Search
              className="w-5 h-5 text-[#6B7280] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="store-search-input"
              type="search"
              value={filters.searchQuery}
              onChange={(e) => onChangeSearch(e.target.value)}
              placeholder="ابحث باسم المنتج أو أدخل الكود مباشرة (مثال: QS-NS-202 أو QS-EL-1005)..."
              className="w-full h-11 pr-11 pl-10 rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] focus:bg-white text-sm text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:border-[#C88A1E] focus:ring-2 focus:ring-[#C88A1E]/20 transition-colors"
            />
            {filters.searchQuery && (
              <button
                type="button"
                onClick={() => onChangeSearch('')}
                aria-label="مسح البحث"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#6B7280] hover:text-[#111827] rounded cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Filter Toggles & Sort Select */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleFavoritesOnly}
              aria-pressed={filters.favoritesOnly}
              className={`inline-flex items-center gap-1.5 px-3.5 h-11 rounded-lg border text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filters.favoritesOnly
                  ? 'bg-[#131921] border-[#131921] text-white'
                  : 'bg-white border-[#D1D5DB] text-[#374151] hover:border-[#9CA3AF]'
              }`}
            >
              <Heart className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>المفضلة</span>
              <span className="font-mono text-xs tabular-nums opacity-80">
                ({favoritesCount})
              </span>
            </button>

            <div className="relative flex items-center">
              <SlidersHorizontal
                className="w-4 h-4 text-[#6B7280] absolute right-3 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="store-sort-select" className="sr-only">
                ترتيب المنتجات
              </label>
              <select
                id="store-sort-select"
                value={filters.sortBy}
                onChange={(e) => onChangeSort(e.target.value as SortOption)}
                className="h-11 pr-9 pl-4 rounded-lg border border-[#D1D5DB] bg-white text-sm font-medium text-[#111827] focus:outline-none focus:border-[#C88A1E] focus:ring-2 focus:ring-[#C88A1E]/20 cursor-pointer"
              >
                <option value="bestseller">الترتيب: الأكثر طلباً</option>
                <option value="rating">الأعلى تقييماً</option>
                <option value="name-asc">الاسم: أ - ي</option>
              </select>
            </div>
          </div>
        </div>

        {/* Row 2: 10-Department Interactive Segmented Filter Tabs */}
        <div
          role="tablist"
          aria-label="أقسام المعرض البيعية"
          className="flex items-center gap-1.5 overflow-x-auto md:flex-wrap no-scrollbar pt-1 pb-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filters.department === 'all'}
            onClick={() => onChangeDepartment('all')}
            className={`px-3.5 py-2 min-h-[40px] rounded-lg text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              filters.department === 'all'
                ? 'bg-[#131921] text-white'
                : 'bg-[#F3F4F6] text-[#374151] hover:bg-[#E5E7EB]'
            }`}
          >
            <span>جميع الأقسام</span>
            <span className="font-mono text-xs tabular-nums mr-1.5 opacity-75">
              {departmentCounts.all}
            </span>
          </button>

          {DEPARTMENTS.map((dept) => {
            const isActive = filters.department === dept.id;
            return (
              <button
                key={dept.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeDepartment(dept.id)}
                className={`px-3.5 py-2 min-h-[40px] rounded-lg text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#131921] text-white'
                    : 'bg-[#F3F4F6] text-[#374151] hover:bg-[#E5E7EB]'
                }`}
              >
                <span>{dept.nameAr}</span>
                <span className="font-mono text-xs tabular-nums mr-1.5 opacity-75">
                  {departmentCounts[dept.id]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Result Summary Row (Clean unboxed metadata) */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#4B5563]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-[#111827] tabular-nums" data-testid="catalog-result-count">
            عرض {resultCount} منتج
          </span>
          {filters.department !== 'all' && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                قسم{' '}
                {DEPARTMENTS.find((d) => d.id === filters.department)?.nameAr}
              </span>
            </>
          )}
          {filters.searchQuery.trim() && (
            <>
              <span aria-hidden="true">·</span>
              <span>نتائج البحث عن &ldquo;{filters.searchQuery.trim()}&rdquo;</span>
            </>
          )}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="text-sm font-bold text-[#B47612] hover:text-[#925E0B] underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            إعادة تعيين الفلاتر
          </button>
        )}
      </div>
    </div>
  );
}
