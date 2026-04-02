import { Users, Target, Award, Heart } from 'lucide-react'

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/10 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-balance md:text-5xl">
            About <span className="text-primary">Blink</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
            We&apos;re on a mission to make quality products accessible to everyone.
            Founded in 2024, Blink has grown to become one of the most trusted
            e-commerce destinations.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Blink started with a simple idea: everyone deserves access to quality
                products without breaking the bank. What began as a small online store
                has evolved into a comprehensive shopping destination serving customers
                worldwide.
              </p>
              <p>
                Our team is passionate about curating the best products across
                electronics, fashion, home goods, and more. We work directly with
                trusted manufacturers to ensure every item meets our quality standards.
              </p>
              <p>
                Today, we&apos;re proud to have served over 100,000 happy customers and
                continue to grow our selection while maintaining the exceptional service
                that sets us apart.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
            Our Values
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border bg-card p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Target className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold text-lg">Quality First</h3>
              <p className="text-sm text-muted-foreground">
                We never compromise on quality. Every product is carefully selected and tested.
              </p>
            </div>
            <div className="rounded-xl border bg-card p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold text-lg">Customer Focus</h3>
              <p className="text-sm text-muted-foreground">
                Your satisfaction is our priority. We&apos;re always here to help and support.
              </p>
            </div>
            <div className="rounded-xl border bg-card p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Award className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold text-lg">Excellence</h3>
              <p className="text-sm text-muted-foreground">
                We strive for excellence in everything from product selection to delivery.
              </p>
            </div>
            <div className="rounded-xl border bg-card p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Heart className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold text-lg">Integrity</h3>
              <p className="text-sm text-muted-foreground">
                Honest pricing, transparent policies, and genuine care for our customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 text-center md:grid-cols-4">
            <div>
              <div className="text-4xl font-bold text-primary md:text-5xl">100K+</div>
              <div className="mt-2 text-muted-foreground">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary md:text-5xl">5000+</div>
              <div className="mt-2 text-muted-foreground">Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary md:text-5xl">50+</div>
              <div className="mt-2 text-muted-foreground">Countries</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary md:text-5xl">4.9</div>
              <div className="mt-2 text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">Our Team</h2>
          <p className="mx-auto mb-12 max-w-2xl text-muted-foreground">
            Behind Blink is a dedicated team of professionals passionate about
            delivering the best shopping experience.
          </p>
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
            <div className="rounded-xl border bg-card p-6">
              <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20" />
              <h3 className="font-semibold">Sarah Johnson</h3>
              <p className="text-sm text-muted-foreground">Founder & CEO</p>
            </div>
            <div className="rounded-xl border bg-card p-6">
              <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20" />
              <h3 className="font-semibold">Michael Chen</h3>
              <p className="text-sm text-muted-foreground">Head of Operations</p>
            </div>
            <div className="rounded-xl border bg-card p-6">
              <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20" />
              <h3 className="font-semibold">Emily Davis</h3>
              <p className="text-sm text-muted-foreground">Customer Success</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
