import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
    const [food, setFood] = useState([]);
    const [form, setForm] = useState({
        nama: "",
        gambar: null,
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    // const handleFileChange = (e) => {
    //     setForm({
    //         ...form,
    //         gambar: e.target.files[0],
    //     });
    // };

    const handleFileChange = (e) => {
        setForm({
            ...form,
            gambar: e.target.files[0],
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("nama", form.nama);
        if (form.gambar) {
            formData.append("gambar", form.gambar);
        }

        await axios.post("http://127.0.0.1:8000/api/food", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        getFood();
    };

    const getFood = async () => {
        const response = await axios.get("http://127.0.0.1:8000/api/food");
        setFood(response.data);
    };

    useEffect(() => {
        getFood();
    }, []);

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="nama"
                    value={form.nama}
                    onChange={handleChange}
                    placeholder="Nama"
                />
               <input type="file" name="gambar" onChange={handleFileChange} accept="image/*" />
                <button type="submit">Kirim</button>
            </form>

            {food.map((item) => (
                <div key={item.id}>
                    <h3>{item.nama}</h3>
                    {item.gambar && (
                        <img
                            src={`http://127.0.0.1:8000/storage/${item.gambar}`}
                            alt={item.nama}
                            width={200}
                        />
                    )}
                </div>
            ))}
        </>
    );
}

export default App;
