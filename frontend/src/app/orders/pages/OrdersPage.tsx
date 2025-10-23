import { ArrowRight, Banknote, Package, Plus, ShoppingBag } from "lucide-react";

import CreateOrderModal from "../components/CreateOrderModal";
import DataCard from "../components/DataCard";
import { OrderService } from "../../../services/orderService";
import { useOrders } from "../../../hooks/useOrders";
import { useState } from "react";

const OrdersPage = () => {
  const { orders, loading, error, advanceOrderStatus, createOrder } =
    useOrders();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "initiated":
        return "bg-yellow-100 text-yellow-800";
      case "sent":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getNextStatusColor = (status: string) => {
    switch (status) {
      case "initiated":
        return "text-blue-600 dark:text-blue-500";
      case "sent":
        return "text-green-600 dark:text-green-500";
      default:
        return "text-gray-600 dark:text-gray-500";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "initiated":
        return "Iniciada";
      case "sent":
        return "Enviada";
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("es-CO", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleAdvanceStatus = async (orderId: number) => {
    await advanceOrderStatus(orderId);
  };

  const getNextStatusText = (currentStatus: string) => {
    switch (currentStatus) {
      case "initiated":
        return "Enviar";
      case "sent":
        return "Entregar";
      default:
        return "Avanzar";
    }
  };

  // Calcular estadísticas
  const stats = OrderService.calculateOrderStats(orders);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Ordenes</h1>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="px-4 py-2 bg-blue-500 text-white rounded-md cursor-pointer hover:bg-blue-600 transition flex items-center gap-3"
        >
          Nueva Orden
          <Plus size={20} strokeWidth={2} />
        </button>
      </div>
      <div className="flex gap-2 flex-wrap items-center">
        <DataCard
          icon={<ShoppingBag size={30} strokeWidth={2} />}
          title="Total ordenes"
          value={stats.totalOrders}
          color="blue"
        />
        <DataCard
          icon={<Banknote size={30} strokeWidth={2} />}
          title="Ingresos totales"
          value={`$${stats.totalRevenue.toFixed(2)}`}
          color="green"
        />
        <DataCard
          icon={<Package size={30} strokeWidth={2} />}
          title="Promedio por orden"
          value={`$${stats.averageOrderValue.toFixed(2)}`}
          color="purple"
        />
      </div>
      <div className="mt-5">
        {/* Vista de tabla para pantallas grandes */}
        <div className="hidden md:block relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-6 py-3">
                  ID
                </th>
                <th scope="col" className="px-6 py-3">
                  Cliente
                </th>
                <th scope="col" className="px-6 py-3">
                  Estado
                </th>
                <th scope="col" className="px-6 py-3">
                  Total
                </th>
                <th scope="col" className="px-6 py-3">
                  Fecha
                </th>
                <th scope="col" className="px-6 py-3">
                  Items
                </th>
                <th scope="col" className="px-6 py-3">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-4 text-center">
                    Cargando órdenes...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-4 text-center text-red-500"
                  >
                    Error: {error}
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-4 text-center">
                    No hay órdenes disponibles
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr
                    key={order.id}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      #{order.id}
                    </th>
                    <td className="px-6 py-4">{order.clientName}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          order.status
                        )}`}
                      >
                        {getStatusText(order.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-green-600 dark:text-green-400">
                      ${order.total}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-6 py-4">{order.items.length} item(s)</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          onClick={() => handleAdvanceStatus(order.id)}
                          className={`font-medium ${getNextStatusColor(
                            order.status
                          )} hover:underline flex items-center gap-2 cursor-pointer`}
                          title={getNextStatusText(order.status)}
                        >
                          <ArrowRight className="w-4 h-4" />
                          {getNextStatusText(order.status)}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="md:hidden space-y-4">
          {loading ? (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center">
              Cargando órdenes...
            </div>
          ) : error ? (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center text-red-500">
              Error: {error}
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center">
              No hay órdenes disponibles
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                      Orden #{order.id}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {order.clientName}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {getStatusText(order.status)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Total</p>
                    <p className="font-semibold text-green-600 dark:text-green-400 text-lg">
                      ${order.total}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Items</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {order.items.length} item(s)
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    Fecha
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">
                    {formatDate(order.createdAt)}
                  </p>
                </div>

                <div className="pt-2 border-t dark:border-gray-700">
                  <button
                    onClick={() => handleAdvanceStatus(order.id)}
                    className={`w-full font-medium ${getNextStatusColor(
                      order.status
                    )} hover:underline flex items-center justify-center gap-2 cursor-pointer py-2`}
                  >
                    <ArrowRight className="w-4 h-4" />
                    {getNextStatusText(order.status)}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modal para crear orden */}
      <CreateOrderModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={createOrder}
      />
    </div>
  );
};

export default OrdersPage;
