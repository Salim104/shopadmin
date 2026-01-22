import React from 'react';
import Link from 'next/link';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function StorefrontPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <div className="mb-8 p-4 bg-blue-500/10 rounded-full animate-bounce">
        <ShoppingBag className="w-12 h-12 text-blue-500" />
      </div>
      <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
        Lumina <span className="text-blue-500">Store</span>
      </h1>
      <p className="text-xl text-zinc-400 max-w-2xl mb-10 leading-relaxed">
        Experience the future of shopping with our curated collection of premium products. 
        Sleek, modern, and built for speed.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-6 text-lg rounded-xl">
          Shop Now <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
        <Link href="/admin/dashboard">
          <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 text-white font-bold px-8 py-6 text-lg rounded-xl">
            Go to Admin
          </Button>
        </Link>
      </div>
      
      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
        <FeatureCard title="Fast Shipping" description="Delivery to your doorstep in 48 hours or less." />
        <FeatureCard title="Secure Payments" description="Your data is protected with state-of-the-art encryption." />
        <FeatureCard title="24/7 Support" description="Our team is always here to help you with your needs." />
      </div>
    </div>
  );
}

function FeatureCard({ title, description }: { title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 text-left hover:border-blue-500/30 transition-all duration-300">
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-zinc-500 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
