// src/features/home/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      <section className="bg-gradient-to-r from-teal-800 to-blue-700 text-white py-20">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl leading-tight font-serif" style={{ fontFamily: "'Playfair Display', serif" }}>
            TiendaSol
          </h1>
          <p className="mt-4 text-lg md:text-xl">Mercado de vendedores independientes.</p>
          <p className="mt-2 text-sm max-w-2xl mx-auto text-gray-100/90">Buscá. Comprá. Vendé.</p>
          <div className="mt-8">
            <Link to="/catalogo" className="inline-block bg-white text-teal-800 px-6 py-2 rounded-full font-medium shadow-lg">
              Ir al catálogo
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-2xl font-semibold mb-4">Qué ofrecemos</h2>
          <ul className="space-y-3 text-gray-600">
            <li>Publicá tus productos en minutos.</li>
            <li>Gestión simple de stock.</li>
            <li>Notificaciones en tiempo real.</li>
          </ul>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="container mx-auto px-6 max-w-4xl grid md:grid-cols-3 gap-6 text-center">
          <div>
            <h4 className="font-semibold">Vendedores</h4>
            <p className="text-sm text-gray-600">Panel para administrar ventas.</p>
          </div>
          <div>
            <h4 className="font-semibold">Compradores</h4>
            <p className="text-sm text-gray-600">Carrito y pagos rápidos.</p>
          </div>
          <div>
            <h4 className="font-semibold">Soporte</h4>
            <p className="text-sm text-gray-600">Ayuda y políticas claras.</p>
          </div>
        </div>
      </section>

      <section className="py-12 text-center">
        <p className="text-gray-600">¿Querés vender?</p>
        <div className="mt-4 flex justify-center gap-4">
          <Link to="/registrarse" className="inline-block bg-teal-700 text-white px-5 py-2 rounded-full font-medium shadow">
            Soy vendedor
          </Link>
          <Link to="/catalogo" className="inline-block border border-teal-700 text-teal-700 px-5 py-2 rounded-full font-medium">
            Ver catálogo
          </Link>
        </div>
      </section>
    </main>
  );
}
