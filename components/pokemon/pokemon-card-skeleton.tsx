import { Card, CardContent } from "../ui/card"
import { Skeleton } from "../ui/skeleton"

export function PokemonCardSkeleton() {
  return (
    <Card className="bg-card border-border">
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Image skeleton */}
          <Skeleton className="aspect-square w-full rounded-lg" />

          {/* Name skeleton */}
          <Skeleton className="h-6 w-3/4 mx-auto" />

          {/* Type badge skeleton */}
          <div className="flex justify-center">
            <Skeleton className="h-5 w-16 rounded-full" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
