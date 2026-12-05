import { useSelector } from 'react-redux';
import CreateUser from '../features/user/CreateUser';
import Button from './Button';
import { Link } from 'react-router-dom';
import { getRecentOrders } from '../services/apiRestaurant';
import { formatCurrency } from '../utils/helpers';

function Home() {
  const username = useSelector((state) => state.user.username);
  const recent = getRecentOrders();

  return (
    <div className="my-10 px-4 text-center sm:my-16">
      <h1 className="mb-8  text-xl font-semibold md:text-3xl">
        The best pizza.
        <br />
        <span className="text-yellow-500">
          Straight out of the oven, straight to you.
        </span>
      </h1>

      {username === '' ? (
        <CreateUser />
      ) : (
        <Button to="/menu" type="primary">
          Continue ordering, {username}
        </Button>
      )}

      {recent.length > 0 && (
        <div className="mx-auto mt-12 max-w-md text-left">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-500">
            Your recent orders
          </h2>
          <ul className="divide-y divide-stone-200 border-y border-stone-200">
            {recent.map((o) => (
              <li key={o.id}>
                <Link
                  to={`/order/${o.id}`}
                  className="flex items-center justify-between py-3 text-sm hover:text-yellow-600"
                >
                  <span className="font-semibold">#{o.id}</span>
                  <span>
                    {o.cart.length} {o.cart.length === 1 ? 'pizza' : 'pizzas'} ·{' '}
                    {formatCurrency(o.orderPrice + o.priorityPrice)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="mt-10 text-xs text-stone-400">
        Hosted demo: orders are saved in this browser only.
      </p>
    </div>
  );
}

export default Home;
