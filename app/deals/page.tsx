"use client"

import { useState, useMemo, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Search, SlidersHorizontal, ArrowUpDown, Grid3x3, LayoutList, X, Filter, Sparkles, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { allProducts, categories, getTotalProductCount } from "@/lib/products"

type SortOption = "discount" | "price-low" | "price-high" | "rating" | "newest" | "drops"
type VerdictFilter = "all" | "BUY" | "WAIT" | "OK"

const ITEMS_PER_PAGE = 24

function DealsContent() {
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")
  const [sortBy, setSortBy] = useState<SortOption>("discount")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [verdictFilter, setVerdictFilter] = useState<VerdictFilter>("all")
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000])
  const [showFilters, setShowFilters] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  // Handle URL search params
  useEffect(() => {
    const sortParam = searchParams.get("sort")
    if (sortParam && ["discount", "price-low", "price-high", "rating", "newest", "drops"].includes(sortParam)) {
      setSortBy(sortParam as SortOption)
    }
    const categoryParam = searchParams.get("category")
    if (categoryParam) {
      setActiveCategory(categoryParam)
    }
    const verdictParam = searchParams.get("verdict")
    if (verdictParam && ["all", "BUY", "WAIT", "OK"].includes(verdictParam)) {
      setVerdictFilter(verdictParam as VerdictFilter)
    }
  }, [searchParams])

  const totalProductCount = getTotalProductCount()

  const filtered = useMemo(() => {
    let list = [...allProducts]

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags?.some(t => t.toLowerCase().includes(q))
      )
    }

    // Category filter
    if (activeCategory !== "All") {
      list = list.filter(p => p.category === activeCategory)
    }

    // Verdict filter
    if (verdictFilter !== "all") {
      list = list.filter(p => p.aiVerdict.verdict === verdictFilter)
    }

    // Price range filter
    list = list.filter(p => p.currentPrice >= priceRange[0] && p.currentPrice <= priceRange[1])

    // Sorting
    switch (sortBy) {
      case "discount":
      case "drops":
        list.sort((a, b) => b.discount - a.discount)
        break
      case "price-low":
        list.sort((a, b) => a.currentPrice - b.currentPrice)
        break
      case "price-high":
        list.sort((a, b) => b.currentPrice - a.currentPrice)
        break
      case "rating":
        list.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        break
    }

    return list
  }, [searchQuery, activeCategory, sortBy, verdictFilter, priceRange])

  const clearFilters = () => {
    setSearchQuery("")
    setActiveCategory("All")
    setVerdictFilter("all")
    setPriceRange([0, 5000])
    setCurrentPage(1)
  }

  const hasActiveFilters = searchQuery || activeCategory !== "All" || verdictFilter !== "all" || priceRange[0] > 0 || priceRange[1] < 5000

  // Pagination
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginatedProducts = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  // Reset to page 1 when filters change
  const handleFilterChange = (setter: () => void) => {
    setter()
    setCurrentPage(1)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">All Deals</h1>
          <p className="text-muted-foreground">
            AI-verified deals updated in real-time. <strong className="text-foreground">{totalProductCount.toLocaleString()}</strong> products tracked worldwide.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6 animate-slide-up">
          <div className="flex items-center gap-2 rounded-xl border border-border bg-[#0F172A] p-2 glow-border">
            <div className="flex flex-1 items-center gap-2 px-3">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products, brands, categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="text-muted-foreground hover:text-foreground">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className={`gap-2 ${showFilters ? "bg-primary/20 text-primary" : "text-muted-foreground"}`}
            >
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="mb-6 p-4 rounded-xl border border-border bg-card animate-slide-up">
            <div className="flex flex-wrap gap-4">
              {/* AI Verdict Filter */}
              <div>
                <p className="text-xs text-muted-foreground mb-2">AI Verdict</p>
                <div className="flex gap-2">
                  {(["all", "BUY", "WAIT", "OK"] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => setVerdictFilter(v)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        verdictFilter === v
                          ? v === "BUY"
                            ? "bg-accent/20 text-accent border border-accent/30"
                            : v === "WAIT"
                            ? "bg-[#FACC15]/20 text-[#FACC15] border border-[#FACC15]/30"
                            : v === "OK"
                            ? "bg-primary/20 text-primary border border-primary/30"
                            : "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {v === "all" ? "All" : v === "BUY" ? "Buy Now" : v === "WAIT" ? "Wait" : "Fair Price"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <p className="text-xs text-muted-foreground mb-2">Price Range</p>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
                    className="w-20 px-2 py-1.5 rounded-lg bg-secondary border border-border text-sm text-foreground"
                    placeholder="Min"
                  />
                  <span className="text-muted-foreground">to</span>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                    className="w-20 px-2 py-1.5 rounded-lg bg-secondary border border-border text-sm text-foreground"
                    placeholder="Max"
                  />
                </div>
              </div>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <div className="flex items-end">
                  <Button variant="ghost" size="sm" onClick={clearFilters} className="text-destructive hover:text-destructive/80">
                    <X className="h-4 w-4 mr-1" />
                    Clear All
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Categories */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-slide-up">
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort & View */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center gap-1 rounded-lg bg-secondary p-1">
              {(
                [
                  { value: "discount" as const, label: "Top Drops" },
                  { value: "price-low" as const, label: "Low $" },
                  { value: "price-high" as const, label: "High $" },
                  { value: "rating" as const, label: "Rating" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setSortBy(opt.value)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                    sortBy === opt.value
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex items-center rounded-lg bg-secondary p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`rounded-md p-1.5 transition-all ${
                  viewMode === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                }`}
                aria-label="Grid view"
              >
                <Grid3x3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`rounded-md p-1.5 transition-all ${
                  viewMode === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                }`}
                aria-label="List view"
              >
                <LayoutList className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Showing <strong className="text-foreground">{paginatedProducts.length}</strong> of {filtered.length.toLocaleString()} matches ({totalProductCount.toLocaleString()} total)
          </span>
          {activeCategory !== "All" && (
            <Badge
              variant="outline"
              className="border-primary/30 bg-primary/10 text-primary cursor-pointer"
              onClick={() => setActiveCategory("All")}
            >
              {activeCategory} <X className="h-3 w-3 ml-1" />
            </Badge>
          )}
          {verdictFilter !== "all" && (
            <Badge
              variant="outline"
              className={`cursor-pointer ${
                verdictFilter === "BUY"
                  ? "border-accent/30 bg-accent/10 text-accent"
                  : verdictFilter === "WAIT"
                  ? "border-[#FACC15]/30 bg-[#FACC15]/10 text-[#FACC15]"
                  : "border-primary/30 bg-primary/10 text-primary"
              }`}
              onClick={() => setVerdictFilter("all")}
            >
              {verdictFilter} <X className="h-3 w-3 ml-1" />
            </Badge>
          )}
          {searchQuery && (
            <Badge
              variant="outline"
              className="border-primary/30 bg-primary/10 text-primary cursor-pointer"
              onClick={() => setSearchQuery("")}
            >
              &quot;{searchQuery}&quot; <X className="h-3 w-3 ml-1" />
            </Badge>
          )}
          <div className="flex items-center gap-1 text-xs text-muted-foreground ml-auto">
            <ArrowUpDown className="h-3 w-3" />
            Sorted by {sortBy === "discount" ? "Top Drops" : sortBy === "price-low" ? "Low Price" : sortBy === "price-high" ? "High Price" : "Rating"}
          </div>
        </div>

        {/* No Results */}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Sparkles className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No products found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search or filters</p>
            <Button onClick={clearFilters} className="cta-gradient text-primary-foreground border-0">
              Clear Filters
            </Button>
          </div>
        )}

        {/* Product Grid */}
        <div
          className={
            viewMode === "grid"
              ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "flex flex-col gap-4"
          }
        >
          {paginatedProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </Button>
            
            <div className="flex items-center gap-1">
              {currentPage > 3 && (
                <>
                  <button
                    onClick={() => setCurrentPage(1)}
                    className="h-8 w-8 rounded-md text-sm hover:bg-secondary"
                  >
                    1
                  </button>
                  {currentPage > 4 && <span className="text-muted-foreground">...</span>}
                </>
              )}
              
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let page: number
                if (totalPages <= 5) {
                  page = i + 1
                } else if (currentPage <= 3) {
                  page = i + 1
                } else if (currentPage >= totalPages - 2) {
                  page = totalPages - 4 + i
                } else {
                  page = currentPage - 2 + i
                }
                
                if (page < 1 || page > totalPages) return null
                
                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`h-8 w-8 rounded-md text-sm transition-all ${
                      currentPage === page
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-secondary"
                    }`}
                  >
                    {page}
                  </button>
                )
              })}
              
              {currentPage < totalPages - 2 && totalPages > 5 && (
                <>
                  {currentPage < totalPages - 3 && <span className="text-muted-foreground">...</span>}
                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    className="h-8 w-8 rounded-md text-sm hover:bg-secondary"
                  >
                    {totalPages}
                  </button>
                </>
              )}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="gap-1"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
            
            <span className="text-sm text-muted-foreground ml-4">
              Page {currentPage} of {totalPages}
            </span>
          </div>
        )}

        {/* Stats */}
        {filtered.length > 0 && (
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-card border border-border text-center">
              <p className="text-2xl font-bold text-accent">{filtered.filter(p => p.aiVerdict.verdict === "BUY").length}</p>
              <p className="text-xs text-muted-foreground">Buy Now Deals</p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border text-center">
              <p className="text-2xl font-bold text-[#FACC15]">{filtered.filter(p => p.aiVerdict.verdict === "WAIT").length}</p>
              <p className="text-xs text-muted-foreground">Wait for Drop</p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border text-center">
              <p className="text-2xl font-bold text-destructive">{filtered.filter(p => p.isFakeDiscount).length}</p>
              <p className="text-xs text-muted-foreground">Fake Discounts</p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border text-center">
              <p className="text-2xl font-bold text-primary">{Math.round(filtered.reduce((a, b) => a + b.discount, 0) / filtered.length)}%</p>
              <p className="text-xs text-muted-foreground">Avg. Discount</p>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}

export default function DealsPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 lg:px-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-muted-foreground">Loading deals...</p>
          </div>
        </div>
        <Footer />
      </main>
    }>
      <DealsContent />
    </Suspense>
  )
}
