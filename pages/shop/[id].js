// /pages/shop/[id].js
import { useRouter } from 'next/router';
import { useSelector } from 'react-redux';

export default function ShopPage() {
  const router = useRouter();
  const { id } = router.query;
  const shop = useSelector((state) => state.shops.list.find((shop) => shop.id === id));

  if (!shop) {
    return <div>Shop not found</div>;
  }

  return (
    <div>
      <h1>{shop.name}</h1>
      <p>Location: {shop.location}</p>
      {/* List of products will go here */}
    </div>
  );
}
