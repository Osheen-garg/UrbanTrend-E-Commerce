import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, MapPin } from "lucide-react";
import api from "../services/api";
import Footer from "../components/Footer";

function Address() {
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      const res = await api.get("/address/");
      setAddresses(res.data.addresses);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.put(`/address/${editingId}`, form);
      } else {
        await api.post("/address/add", form);
      }

      setForm({
        fullName: "",
        phone: "",
        street: "",
        city: "",
        state: "",
        pincode: "",
      });

      setEditingId(null);
      setShowForm(false);

      fetchAddresses();

    } catch (err) {
      console.log(err);
    }
  };

  const editAddress = (address) => {
    setEditingId(address._id);

    setForm({
      fullName: address.fullName,
      phone: address.phone,
      street: address.street,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
    });

    setShowForm(true);
  };

  const deleteAddress = async (id) => {
    if (!window.confirm("Delete this address?")) return;

    try {
      await api.delete(`/address/${id}`);
      fetchAddresses();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">

      <div className="max-w-6xl mx-auto px-6">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-4xl font-bold">
            My Addresses
          </h1>

          <button
            onClick={() => {
              setShowForm(true);
              setEditingId(null);
            }}
            className="bg-black text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-gray-800"
          >
            <Plus size={18} />
            Add Address
          </button>

        </div>

        {/* Address Form */}

        {showForm && (

          <form
            onSubmit={submitHandler}
            className="bg-white rounded-xl shadow p-6 mb-8"
          >

            <div className="grid md:grid-cols-2 gap-5">

              <input
                name="fullName"
                placeholder="Full Name"
                value={form.fullName}
                onChange={handleChange}
                className="border rounded-lg p-3"
                required
              />

              <input
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="border rounded-lg p-3"
                required
              />

              <input
                name="street"
                placeholder="Street Address"
                value={form.street}
                onChange={handleChange}
                className="border rounded-lg p-3 md:col-span-2"
                required
              />

              <input
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
                className="border rounded-lg p-3"
                required
              />

              <input
                name="state"
                placeholder="State"
                value={form.state}
                onChange={handleChange}
                className="border rounded-lg p-3"
                required
              />

              <input
                name="pincode"
                placeholder="Pincode"
                value={form.pincode}
                onChange={handleChange}
                className="border rounded-lg p-3"
                required
              />

            </div>

            <div className="flex gap-4 mt-6">

              <button
                type="submit"
                className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800"
              >
                {editingId ? "Update Address" : "Save Address"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                }}
                className="border px-8 py-3 rounded-lg"
              >
                Cancel
              </button>

            </div>

          </form>

        )}

        {/* Address List */}

        {addresses.length === 0 ? (

          <div className="bg-white rounded-xl shadow text-center py-20">

            <MapPin
              size={70}
              className="mx-auto text-gray-400"
            />

            <h2 className="text-3xl font-bold mt-5">
              No Address Found
            </h2>

            <p className="text-gray-500 mt-3">
              Add your first delivery address.
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 gap-6">

            {addresses.map((address) => (

              <div
                key={address._id}
                className={`bg-white rounded-xl shadow p-6 border-2 ${
                  selectedAddress === address._id
                    ? "border-black"
                    : "border-transparent"
                }`}
              >

                <div className="flex justify-between">

                  <input
                    type="radio"
                    checked={selectedAddress === address._id}
                    onChange={() =>
                      setSelectedAddress(address._id)
                    }
                  />

                  <div className="flex gap-3">

                    <button
                      onClick={() => editAddress(address)}
                    >
                      <Pencil
                        className="text-blue-600"
                        size={18}
                      />
                    </button>

                    <button
                      onClick={() =>
                        deleteAddress(address._id)
                      }
                    >
                      <Trash2
                        className="text-red-600"
                        size={18}
                      />
                    </button>

                  </div>

                </div>

                <h2 className="text-xl font-semibold mt-3">
                  {address.fullName}
                </h2>

                <p className="mt-2">{address.street}</p>

                <p>
                  {address.city}, {address.state}
                </p>

                <p>{address.pincode}</p>

                <p className="mt-2 font-medium">
                  {address.phone}
                </p>

              </div>

            ))}

          </div>

        )}

      </div>
   <Footer/>
    </div>
  );
}

export default Address;