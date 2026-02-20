import { T, Num, Currency, DateTime, Var, Plural } from "gt-next";
import { getGT } from "gt-next/server";
import { LocaleSelector } from "gt-next";

type OrderStatus = "confirmed" | "preparing" | "on_the_way" | "delivered";

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  restaurant: string;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  estimatedDelivery: Date;
  orderedAt: Date;
}

const orders: Order[] = [
  {
    id: "ORD-7291",
    restaurant: "Sakura Ramen House",
    status: "on_the_way",
    items: [
      { name: "Tonkotsu Ramen", quantity: 2, price: 14.5 },
      { name: "Gyoza", quantity: 1, price: 8.0 },
      { name: "Edamame", quantity: 1, price: 5.5 },
    ],
    total: 42.5,
    estimatedDelivery: new Date(Date.now() + 18 * 60000),
    orderedAt: new Date(Date.now() - 35 * 60000),
  },
  {
    id: "ORD-7288",
    restaurant: "Bella Napoli",
    status: "preparing",
    items: [
      { name: "Margherita Pizza", quantity: 1, price: 16.0 },
      { name: "Caesar Salad", quantity: 1, price: 11.0 },
    ],
    total: 27.0,
    estimatedDelivery: new Date(Date.now() + 40 * 60000),
    orderedAt: new Date(Date.now() - 12 * 60000),
  },
  {
    id: "ORD-7280",
    restaurant: "El Parador",
    status: "delivered",
    items: [
      { name: "Chicken Burrito", quantity: 3, price: 12.0 },
      { name: "Churros", quantity: 2, price: 6.5 },
    ],
    total: 49.0,
    estimatedDelivery: new Date(Date.now() - 60 * 60000),
    orderedAt: new Date(Date.now() - 120 * 60000),
  },
  {
    id: "ORD-7293",
    restaurant: "Golden Dragon",
    status: "confirmed",
    items: [
      { name: "Kung Pao Chicken", quantity: 1, price: 13.5 },
      { name: "Fried Rice", quantity: 2, price: 9.0 },
      { name: "Spring Rolls", quantity: 1, price: 7.0 },
      { name: "Hot and Sour Soup", quantity: 1, price: 6.5 },
    ],
    total: 45.0,
    estimatedDelivery: new Date(Date.now() + 55 * 60000),
    orderedAt: new Date(Date.now() - 5 * 60000),
  },
];

function getStatusColor(status: OrderStatus): string {
  switch (status) {
    case "confirmed":
      return "text-blue-400 bg-blue-400/10 border-blue-400/20";
    case "preparing":
      return "text-amber-400 bg-amber-400/10 border-amber-400/20";
    case "on_the_way":
      return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
    case "delivered":
      return "text-neutral-500 bg-neutral-500/10 border-neutral-500/20";
  }
}

function getProgressWidth(status: OrderStatus): string {
  switch (status) {
    case "confirmed":
      return "w-1/4";
    case "preparing":
      return "w-2/4";
    case "on_the_way":
      return "w-3/4";
    case "delivered":
      return "w-full";
  }
}

function getProgressColor(status: OrderStatus): string {
  switch (status) {
    case "confirmed":
      return "bg-blue-400";
    case "preparing":
      return "bg-amber-400";
    case "on_the_way":
      return "bg-emerald-400";
    case "delivered":
      return "bg-neutral-600";
  }
}

function StatusBadge({ status }: { status: OrderStatus }) {
  const labels: Record<OrderStatus, React.ReactNode> = {
    confirmed: <T>Confirmed</T>,
    preparing: <T>Preparing</T>,
    on_the_way: <T>On the way</T>,
    delivered: <T>Delivered</T>,
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${getStatusColor(status)}`}
    >
      {labels[status]}
    </span>
  );
}

function OrderCard({ order }: { order: Order }) {
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-neutral-100">
            {order.restaurant}
          </h3>
          <p className="text-xs text-neutral-500 mt-0.5">{order.id}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-neutral-800 rounded-full mb-4">
        <div
          className={`h-full rounded-full transition-all ${getProgressWidth(order.status)} ${getProgressColor(order.status)}`}
        />
      </div>

      {/* Order items */}
      <div className="space-y-2 mb-4">
        {order.items.map((item, i) => (
          <div key={i} className="flex items-center justify-between text-sm">
            <T>
              <span className="text-neutral-300">
                <Num>{item.quantity}</Num> x <Var>{item.name}</Var>
              </span>
              <span className="text-neutral-500">
                <Currency currency="USD">{item.price * item.quantity}</Currency>
              </span>
            </T>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-neutral-800 pt-3 flex items-center justify-between">
        <T>
          <div className="text-xs text-neutral-500">
            <Plural n={itemCount}
              singular={<><Num>{itemCount}</Num> item</>}
              plural={<><Num>{itemCount}</Num> items</>}
            />
          </div>
        </T>
        <div className="text-sm font-medium text-neutral-100">
          <Currency currency="USD">{order.total}</Currency>
        </div>
      </div>

      {/* Time info */}
      <div className="mt-3 flex items-center justify-between text-xs text-neutral-500">
        <T>
          <span>
            Ordered: <DateTime>{order.orderedAt}</DateTime>
          </span>
        </T>
        {order.status !== "delivered" ? (
          <T>
            <span>
              Est. delivery: <DateTime>{order.estimatedDelivery}</DateTime>
            </span>
          </T>
        ) : (
          <T>
            <span>
              Delivered: <DateTime>{order.estimatedDelivery}</DateTime>
            </span>
          </T>
        )}
      </div>
    </div>
  );
}

export default async function Home() {
  const gt = await getGT();

  const activeOrders = orders.filter((o) => o.status !== "delivered");
  const pastOrders = orders.filter((o) => o.status === "delivered");
  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-200">
      <header className="border-b border-neutral-800 bg-neutral-950">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a
              href="https://generaltranslation.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-400 hover:text-neutral-200 transition-colors"
            >
              General Translation
            </a>
            <span className="text-neutral-700">/</span>
            <h1 className="text-sm font-semibold text-neutral-100">
              {gt("Food Delivery Tracker")}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/gt-examples/food-delivery"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-neutral-200 transition-colors"
              aria-label="View on GitHub"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <LocaleSelector />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        {/* Disclaimer */}
        <div className="mb-8 px-4 py-3 rounded-lg border border-neutral-800 bg-neutral-900/30 text-xs text-neutral-500">
          <T>
            This is an example application built with General Translation to
            demonstrate internationalization. It does not process real orders.
          </T>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4">
            <T>
              <p className="text-xs text-neutral-500 mb-1">Active orders</p>
              <p className="text-2xl font-semibold text-neutral-100">
                <Num>{activeOrders.length}</Num>
              </p>
            </T>
          </div>
          <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4">
            <T>
              <p className="text-xs text-neutral-500 mb-1">Total items</p>
              <p className="text-2xl font-semibold text-neutral-100">
                <Num>
                  {orders.reduce(
                    (sum, o) =>
                      sum +
                      o.items.reduce((s, item) => s + item.quantity, 0),
                    0
                  )}
                </Num>
              </p>
            </T>
          </div>
          <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4">
            <T>
              <p className="text-xs text-neutral-500 mb-1">Total spent</p>
              <p className="text-2xl font-semibold text-neutral-100">
                <Currency currency="USD">{totalSpent}</Currency>
              </p>
            </T>
          </div>
        </div>

        {/* Active Orders */}
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-neutral-100 mb-4">
            {gt("Active Orders")}
          </h2>
          <div className="space-y-4">
            {activeOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        </section>

        {/* Past Orders */}
        <section>
          <h2 className="text-lg font-semibold text-neutral-100 mb-4">
            {gt("Past Orders")}
          </h2>
          <div className="space-y-4">
            {pastOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
