import { IoCloseOutline } from "react-icons/io5";
import { FiPackage, FiUser } from "react-icons/fi";

const AccountModal = ({ isOpen, onClose, orders, onOpenCart }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-[#faf7f2] dark:bg-[#161311] text-[#1a1411] dark:text-[#f7f3ee] border border-black/10 dark:border-white/10 shadow-2xl p-6 max-h-[82vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <FiUser className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-bold">Veyronix Orders &amp; Tracking</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          >
            <IoCloseOutline className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3">
          {orders.length === 0 ? (
            <div className="text-center py-10 space-y-3">
              <FiPackage className="w-10 h-10 text-gray-400 mx-auto" />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                No orders placed yet. Add your favorite apparel or accessories
                to your bag to checkout easily!
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCart();
                }}
                className="px-5 py-2.5 rounded-full bg-[#221610] text-white dark:bg-white dark:text-[#1a1411] text-xs font-semibold cursor-pointer"
              >
                Open Shopping Bag
              </button>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="p-4 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1f1a17] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm">{order.id}</span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-semibold">
                    {order.status}
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Placed on {order.date} · {order.customer.address}
                </p>
                <div className="text-xs space-y-1 pt-1">
                  {order.items.map((item) => (
                    <div key={item.cartKey} className="flex justify-between">
                      <span>
                        {item.quantity}× {item.title}
                      </span>
                      <span className="font-medium">
                        ${(item.unitPrice * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between font-bold text-sm pt-2 border-t border-black/10 dark:border-white/10">
                  <span>Total Paid</span>
                  <span className="text-primary">
                    ${order.total.toLocaleString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AccountModal;
