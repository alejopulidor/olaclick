import * as Yup from "yup";

import { FieldArray, Form, Formik } from "formik";
import { Plus, Trash2, X } from "lucide-react";

import { useState } from "react";

interface CreateOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (orderData: {
    clientName: string;
    items: Array<{
      description: string;
      quantity: number;
      unitPrice: number;
    }>;
  }) => Promise<void>;
}

interface OrderItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

interface FormValues {
  clientName: string;
  items: OrderItem[];
}

// Esquema de validación con Yup
const validationSchema = Yup.object({
  clientName: Yup.string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(50, "El nombre no puede tener más de 50 caracteres")
    .required("El nombre del cliente es requerido"),
  items: Yup.array()
    .of(
      Yup.object({
        description: Yup.string()
          .min(2, "La descripción debe tener al menos 2 caracteres")
          .max(100, "La descripción no puede tener más de 100 caracteres")
          .required("La descripción es requerida"),
        quantity: Yup.number()
          .min(1, "La cantidad debe ser al menos 1")
          .max(999, "La cantidad no puede ser mayor a 999")
          .required("La cantidad es requerida"),
        unitPrice: Yup.number()
          .min(0.01, "El precio debe ser mayor a 0")
          .max(9999.99, "El precio no puede ser mayor a 9999.99")
          .required("El precio es requerido"),
      })
    )
    .min(1, "Debe agregar al menos un item")
    .required("Los items son requeridos"),
});

const CreateOrderModal = ({
  isOpen,
  onClose,
  onSubmit,
}: CreateOrderModalProps) => {
  const [loading, setLoading] = useState(false);

  const initialValues: FormValues = {
    clientName: "",
    items: [{ description: "", quantity: 1, unitPrice: 0 }],
  };

  const handleSubmit = async (values: FormValues) => {
    setLoading(true);
    try {
      await onSubmit({
        clientName: values.clientName.trim(),
        items: values.items,
      });
      onClose();
    } catch (error) {
      console.error("Error creating order:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = (items: OrderItem[]) => {
    return items.reduce(
      (total, item) => total + item.quantity * item.unitPrice,
      0
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-zinc-800 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-200">
            Nueva Orden
          </h2>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 cursor-pointer"
          >
            <X size={24} />
          </button>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          validateOnMount={true}
          validateOnChange={true}
          validateOnBlur={true}
        >
          {({ values, errors, touched, isValid, setFieldValue }) => (
            <Form className="space-y-4">
              {/* Cliente */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Nombre del Cliente
                </label>
                <input
                  type="text"
                  name="clientName"
                  value={values.clientName}
                  onChange={(e) => setFieldValue("clientName", e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 dark:bg-zinc-700 dark:text-white ${
                    errors.clientName && touched.clientName
                      ? "border-red-500 focus:ring-red-500"
                      : "border-zinc-300 dark:border-zinc-600 focus:ring-blue-500"
                  }`}
                  placeholder="Ej: Juan Pérez"
                />
                {errors.clientName && touched.clientName && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {errors.clientName}
                  </p>
                )}
              </div>

              {/* Items */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Items
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const newItems = [
                        ...values.items,
                        { description: "", quantity: 1, unitPrice: 0 },
                      ];
                      setFieldValue("items", newItems);
                    }}
                    className="flex items-center gap-2 px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition cursor-pointer"
                  >
                    <Plus size={16} />
                    Agregar Item
                  </button>
                </div>

                <FieldArray name="items">
                  {({ remove }) => (
                    <div className="space-y-3">
                      {values.items.map((item, index) => (
                        <div key={index} className="flex gap-3 items-end">
                          <div className="flex-1">
                            <label className="block text-xs text-zinc-600 dark:text-zinc-400 mb-1">
                              Descripción
                            </label>
                            <input
                              type="text"
                              name={`items.${index}.description`}
                              value={item.description}
                              onChange={(e) =>
                                setFieldValue(
                                  `items.${index}.description`,
                                  e.target.value
                                )
                              }
                              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 dark:bg-zinc-700 dark:text-white ${
                                errors.items?.[index] &&
                                typeof errors.items[index] === "object" &&
                                errors.items[index]?.description &&
                                touched.items?.[index]?.description
                                  ? "border-red-500 focus:ring-red-500"
                                  : "border-zinc-300 dark:border-zinc-600 focus:ring-blue-500"
                              }`}
                              placeholder="Ej: Ceviche"
                            />
                            {errors.items?.[index] &&
                              typeof errors.items[index] === "object" &&
                              errors.items[index]?.description &&
                              touched.items?.[index]?.description && (
                                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                  {errors.items[index]?.description}
                                </p>
                              )}
                          </div>
                          <div className="w-20">
                            <label className="block text-xs text-zinc-600 dark:text-zinc-400 mb-1">
                              Cantidad
                            </label>
                            <input
                              type="number"
                              min="1"
                              name={`items.${index}.quantity`}
                              value={item.quantity}
                              onChange={(e) =>
                                setFieldValue(
                                  `items.${index}.quantity`,
                                  parseInt(e.target.value) || 1
                                )
                              }
                              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 dark:bg-zinc-700 dark:text-white ${
                                errors.items?.[index] &&
                                typeof errors.items[index] === "object" &&
                                errors.items[index]?.quantity &&
                                touched.items?.[index]?.quantity
                                  ? "border-red-500 focus:ring-red-500"
                                  : "border-zinc-300 dark:border-zinc-600 focus:ring-blue-500"
                              }`}
                            />
                            {errors.items?.[index] &&
                              typeof errors.items[index] === "object" &&
                              errors.items[index]?.quantity &&
                              touched.items?.[index]?.quantity && (
                                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                  {errors.items[index]?.quantity}
                                </p>
                              )}
                          </div>
                          <div className="w-24">
                            <label className="block text-xs text-zinc-600 dark:text-zinc-400 mb-1">
                              Precio
                            </label>
                            <input
                              type="number"
                              min="0"
                              step="0.01"
                              name={`items.${index}.unitPrice`}
                              value={item.unitPrice}
                              onChange={(e) =>
                                setFieldValue(
                                  `items.${index}.unitPrice`,
                                  parseFloat(e.target.value) || 0
                                )
                              }
                              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 dark:bg-zinc-700 dark:text-white ${
                                errors.items?.[index] &&
                                typeof errors.items[index] === "object" &&
                                errors.items[index]?.unitPrice &&
                                touched.items?.[index]?.unitPrice
                                  ? "border-red-500 focus:ring-red-500"
                                  : "border-zinc-300 dark:border-zinc-600 focus:ring-blue-500"
                              }`}
                            />
                            {errors.items?.[index] &&
                              typeof errors.items[index] === "object" &&
                              errors.items[index]?.unitPrice &&
                              touched.items?.[index]?.unitPrice && (
                                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                  {errors.items[index]?.unitPrice}
                                </p>
                              )}
                          </div>
                          <div className="w-16">
                            <label className="block text-xs text-zinc-600 dark:text-zinc-400 mb-1">
                              Subtotal
                            </label>
                            <div className="px-3 py-2 bg-zinc-100 dark:bg-zinc-700 rounded-md text-sm font-medium">
                              ${(item.quantity * item.unitPrice).toFixed(2)}
                            </div>
                          </div>
                          {values.items.length > 1 && (
                            <button
                              type="button"
                              onClick={() => remove(index)}
                              className="p-2 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 cursor-pointer"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </FieldArray>
                {errors.items && typeof errors.items === "string" && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {errors.items}
                  </p>
                )}
              </div>

              {/* Total */}
              <div className="border-t border-zinc-200 dark:border-zinc-600 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-zinc-800 dark:text-zinc-200">
                    Total:
                  </span>
                  <span className="text-xl font-bold text-green-600 dark:text-green-400">
                    ${calculateTotal(values.items).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Botones */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={loading || !isValid}
                  className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2 cursor-pointer"
                >
                  {loading ? "Creando..." : "Crear Orden"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default CreateOrderModal;
