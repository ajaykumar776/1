import { Link } from "react-router-dom";
import CartIcon from "assets/icons/cartIcon.svg";
export const ActiveOrder = ({ activeOrders, type = "buyer" }) => {
  return (
    <div className="bg-[#FFF7EB] p-5 mb-6 flex flex-col md:flex-row justify-between items-center">
      <div className="flex items-center gap-4">
        <img
          src={CartIcon}
          alt="Cart"
          className="bg-orange-100 p-2 rounded-full"
        />
        <div className="text-left">
          <h2 className="font-semibold text-lg">
            You have {activeOrders || 0} active order
            {activeOrders === 1 ? "" : "s"}
          </h2>
          <p className="text-sm text-gray-600">
            Let us know if you were able to close the deals.
          </p>
        </div>
      </div>
      {type === "buyer" ? (
        <Link
          to="/bazaar/buyer-orders"
          className="bg-black text-white px-5 py-2 rounded-lg min-w-[120px] w-full md:w-auto mt-4 md:mt-0"
        >
          View Orders
        </Link>
      ) : (
        <Link
          to="/seller/orders"
          className="bg-black text-white px-5 py-2  rounded-lg w-full md:w-auto mt-4 md:mt-0"
        >
          View Orders
        </Link>
      )}
    </div>
  );
};
