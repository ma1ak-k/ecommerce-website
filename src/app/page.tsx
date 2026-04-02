import { getAllProducts } from '_/api/services/route.services';
import ProductCard from './_components/ProductCard/ProductCard';
import Link from 'next/link';
import MySwiper from './_components/MySwiper/mySwiper';
import slide1 from '@images/slide1.jpg';
import slide2 from '@images/slide1.jpg';
import slide3 from '@images/slide1.jpg';
import Footer from './_components/Footer/Footer';
import CategoriesSubPart from './_components/CategoriesSubPart/CategoriesSubPart';
import { FaShippingFast, FaShieldAlt, FaUndoAlt, FaHeadset, FaApple, FaGooglePlay } from 'react-icons/fa';


export default async function HomePage() {
  const allProducts = await getAllProducts();

  return (
    <div className="space-y-12">
      <section className="relative">
        <MySwiper imagesList={[slide1.src, slide2.src, slide3.src]} />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/70 via-emerald-500/45 to-emerald-400/30 z-10 pointer-events-none" />
        <div className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-20 text-white z-20 pointer-events-none">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">Fresh Products Delivered<br />to Your Door</h1>
          <p className="mt-4 text-lg md:text-xl">Get 20% off your first order</p>
          <div className="mt-6 flex gap-3 pointer-events-auto">
            <Link href="#products" className="rounded-xl bg-white text-emerald-500 px-8 py-3 font-semibold shadow-lg hover:bg-emerald-50">Shop Now</Link>
            <Link href="#deals" className="rounded-xl border border-white/70 text-white px-8 py-3 font-semibold hover:bg-white/20">View Deals</Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl bg-white p-6 shadow hover:shadow-lg transition">
            <FaShippingFast className="text-emerald-500 text-2xl mb-2" />
            <h3 className="text-lg font-bold">Free Shipping</h3>
            <p className="text-sm text-slate-500">On orders over 500 EGP</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow hover:shadow-lg transition">
            <FaShieldAlt className="text-emerald-500 text-2xl mb-2" />
            <h3 className="text-lg font-bold">Secure Payment</h3>
            <p className="text-sm text-slate-500">100% secure transactions</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow hover:shadow-lg transition">
            <FaUndoAlt className="text-orange-500 text-2xl mb-2" />
            <h3 className="text-lg font-bold">Easy Returns</h3>
            <p className="text-sm text-slate-500">14-day return policy</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow hover:shadow-lg transition">
            <FaHeadset className="text-violet-500 text-2xl mb-2" />
            <h3 className="text-lg font-bold">24/7 Support</h3>
            <p className="text-sm text-slate-500">Dedicated support team</p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <CategoriesSubPart />
      </section>

      <section id="deals" className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 p-8 text-white shadow-lg">
            <span className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-sm font-semibold mb-4">🔥 Deal of the Day</span>
            <h3 className="text-4xl font-bold">Fresh Organic Fruits</h3>
            <p className="mt-2 text-lg text-white/90">Get up to 40% off on selected organic fruits</p>
            <div className="mt-7 text-5xl font-black">40% OFF</div>
            <p className="text-sm mt-1">Use code: <span className="font-bold">ORGANIC40</span></p>
            <Link href="/products" className="mt-6 inline-flex items-center rounded-full bg-white text-emerald-600 px-6 py-3 font-semibold">Shop Now →</Link>
          </div>
          <div className="rounded-2xl bg-gradient-to-r from-orange-500 via-orange-600 to-rose-500 p-8 text-white shadow-lg">
            <span className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-sm font-semibold mb-4">✨ New Arrivals</span>
            <h3 className="text-4xl font-bold">Exotic Vegetables</h3>
            <p className="mt-2 text-lg text-white/90">Discover our latest collection of premium vegetables</p>
            <div className="mt-7 text-5xl font-black">25% OFF</div>
            <p className="text-sm mt-1">Use code: <span className="font-bold">FRESH25</span></p>
            <Link href="/products" className="mt-6 inline-flex items-center rounded-full bg-white text-orange-600 px-6 py-3 font-semibold">Explore Now →</Link>
          </div>
        </div>
      </section>

      <section id="products" className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold mb-4"><span className="text-emerald-500">Featured</span> Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {allProducts?.map(product => (
            <Link key={product._id} href={`/products/${product._id}`} className="group">
              <ProductCard product={product} />
            </Link>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 rounded-2xl bg-emerald-50 p-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 bg-white border rounded-xl px-4 py-2">
              <FaShippingFast className="text-emerald-500" />
              <span className="text-lg font-bold">NEWSLETTER</span>
            </div>
            <h3 className="text-4xl font-bold">Get the Freshest Updates Delivered Free</h3>
            <p className="text-slate-600">Weekly recipes, seasonal offers & exclusive member perks.</p>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-emerald-200 bg-white px-4 py-2">Fresh Picks Weekly</span>
              <span className="rounded-full border border-emerald-200 bg-white px-4 py-2">Free Delivery Codes</span>
              <span className="rounded-full border border-emerald-200 bg-white px-4 py-2">Members-Only Deals</span>
            </div>
            <div className="flex gap-3 mt-4">
              <input type="email" placeholder="you@example.com" className="flex-1 rounded-xl border border-emerald-200 px-4 py-2" />
              <button className="rounded-xl bg-emerald-600 text-white px-6 py-2 font-semibold">Subscribe →</button>
            </div>
            <p className="text-sm text-slate-500">✨ Unsubscribe anytime. No spam, ever.</p>
          </div>

          <div className="rounded-2xl bg-slate-900 text-white p-8">
            <div className="uppercase tracking-wider text-sm text-emerald-300 mb-4">Mobile App</div>
            <h3 className="text-3xl font-bold mb-2">Shop Faster on Our App</h3>
            <p className="text-slate-200 mb-6">Get app-exclusive deals & 15% off your first order.</p>
            <div className="space-y-3">
              <button className="w-full rounded-xl border border-white/20 px-4 py-3 text-left flex gap-3 items-center hover:bg-white/10"><FaApple /> <span>Download on App Store</span></button>
              <button className="w-full rounded-xl border border-white/20 px-4 py-3 text-left flex gap-3 items-center hover:bg-white/10"><FaGooglePlay /> <span>Get it on Google Play</span></button>
            </div>
            <div className="mt-6 text-xl">⭐ 4.9 · 100K+ downloads</div>
          </div>
        </div>
      </section>
    </div>
  );
}

