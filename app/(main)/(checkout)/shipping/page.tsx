"use client";

import { useState, useEffect } from "react";
import Container from "@/components/Container";
import {
  TomanThinIcon,
  TomanIcon,
} from "@/app/assets/icons";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import addresses from "@/app/data/addresses";
import cartProducts from "@/app/data/cart";
import Link from "next/link";
import { Check, ChevronRight, Clock, Truck, X } from "lucide-react";

export default function Shipping() {
  const [shippingDays, setShippingDays] = useState([]);
  const [addressIndex, setAddressIndex] = useState(0);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [shippingDateId, setShippingDateId] = useState(1);
  const [shippingTime, setShippingTime] = useState("morning");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });

    const days = [];

    for (let i = 1; i <= 10; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);

      const parts = formatter.formatToParts(date);

      days.push({
        id: i,
        weekday: parts.find((p) => p.type === "weekday")?.value,
        day: parts.find((p) => p.type === "day")?.value,
        month: parts.find((p) => p.type === "month")?.value,
      });
    }

    setShippingDays(days);
  }, []);

  const openAddressModal = () => {
    setIsAddressModalOpen(true);
  };

  const closeAddressModal = () => {
    setIsAddressModalOpen(false);
  };

  return (
    <>
      <Container>
        <div className="mb-6 rounded-2xl border border-gray-300 bg-white p-4 transition-colors dark:border-white/10 dark:bg-gray-900">
          <div className="relative flex items-center justify-center p-2">
            <a
              href="/cart"
              className="absolute right-0 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-lg p-2 text-sm text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
            >
              <ChevronRight />
              سبد خرید
            </a>

            <img
              src="/images/logo.png"
              alt="Digishop logo"
              className="h-8 max-md:invisible"
            />
          </div>

          <div className="flex items-center justify-center px-4 py-5">
            <div className="relative">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-(--primary-color) text-white">
                <Check strokeWidth="2" className="h-5 w-5" />
              </div>
              <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3 text-center text-xs text-gray-500 text-nowrap dark:text-gray-400">
                سبد خرید
              </div>
            </div>

            <div className="h-0.5 w-12 rounded-full bg-(--primary-color)" />

            <div className="relative">
              <div className="h-8 w-8 rounded-full border-[3px] border-(--primary-color) bg-violet-50 dark:bg-violet-500/10" />
              <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3 text-center text-xs font-bold text-(--primary-color) text-nowrap">
                ارسال
              </div>
            </div>

            <div className="h-0.5 w-12 rounded-full bg-gray-200 dark:bg-white/10" />

            <div className="relative">
              <div className="h-8 w-8 rounded-full border-[3px] border-gray-300 dark:border-white/15" />
              <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3 text-center text-xs text-gray-500 text-nowrap dark:text-gray-400">
                پرداخت
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-5 max-lg:flex-col">
          <div className="min-w-0 flex-1 space-y-5">
            <div className="rounded-2xl border border-gray-300 bg-white p-5 transition-colors dark:border-white/10 dark:bg-gray-900">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-(--primary-color) dark:bg-violet-500/10">
                  <Truck />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="font-bold text-gray-800 dark:text-gray-100">
                      آدرس تحویل سفارش
                    </div>

                    <button
                      type="button"
                      onClick={openAddressModal}
                      className="flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-semibold text-(--primary-color) transition hover:bg-violet-50 dark:hover:bg-violet-500/10"
                    >
                      تغییر آدرس
                      <ChevronRight className="rotate-180" />
                    </button>
                  </div>

                  <div className="mt-3">
                    <p className="text-xl font-bold text-gray-900 dark:text-white">
                      {addresses[addressIndex]?.name}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-400">
                      {addresses[addressIndex]?.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-300 bg-white p-5 transition-colors dark:border-white/10 dark:bg-gray-900">
              <div className="mb-4 flex items-center gap-2">
                <span className="font-bold text-gray-800 dark:text-gray-100">
                  خلاصه سبد خرید
                </span>

                <span className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs text-gray-600 dark:bg-white/5 dark:text-gray-400">
                  {cartProducts.length} کالا
                </span>
              </div>

              <div className="flex gap-3 overflow-x-auto pb-2">
                {cartProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex min-w-20 flex-col items-center gap-2 rounded-xl bg-gray-50 p-3 dark:bg-white/[0.03]"
                  >
                    <div className="h-16 w-16">
                      <img
                        className="h-full w-full object-contain"
                        src={p.image_src}
                        alt={p.name}
                      />
                    </div>

                    <div className="text-center text-xs text-gray-500 dark:text-gray-400">
                      {p.color.name} {p.quantity}x
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-300 bg-white p-5 transition-colors dark:border-white/10 dark:bg-gray-900">
              <div className="flex flex-wrap items-center gap-2 text-gray-800 dark:text-gray-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-(--primary-color) dark:bg-violet-500/10">
                  <Clock />
                </div>

                <span className="font-bold">زمان ارسال</span>

                <span className="rounded-tl-lg rounded-br-lg bg-yellow-400 dark:bg-yellow-600 px-2.5 py-1 text-xs font-bold text-(--text-primary)">
                  ارسال سریع دیجی شاپ!
                </span>
              </div>

              <div className="mt-5 px-2">
                <Swiper
                  modules={[Navigation, FreeMode]}
                  navigation
                  freeMode
                  slidesPerView="auto"
                  spaceBetween={12}
                >
                  {shippingDays.map((d) => (
                    <SwiperSlide key={d.id} className="w-fit!">
                      <button
                        type="button"
                        onClick={() => setShippingDateId(d.id)}
                        className={`flex h-28 w-20 flex-col items-center justify-between rounded-2xl border p-3 transition-all duration-200 ${
                          shippingDateId === d.id
                            ? "border-(--primary-color) bg-(--primary-color) text-white shadow-lg shadow-violet-500/20"
                            : "border-gray-300 bg-gray-50 text-gray-700 hover:border-violet-300 dark:border-white/10 dark:bg-white/[0.03] dark:text-gray-300 dark:hover:border-violet-500/40"
                        }`}
                      >
                        <span className="text-xs">{d.weekday}</span>
                        <span className="text-2xl font-bold">{d.day}</span>
                        <span
                          className={`text-xs ${
                            shippingDateId !== d.id
                              ? "text-gray-500 dark:text-gray-400"
                              : "text-white/80"
                          }`}
                        >
                          {d.month}
                        </span>
                      </button>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              <div className="mt-5 divide-y divide-gray-200 border-y border-gray-300 dark:divide-white/10 dark:border-white/10">
                {[
                  { id: "morning", label: "ساعت 9 تا 17" },
                  { id: "night", label: "ساعت 17 تا 23" },
                ].map((time) => (
                  <button
                    key={time.id}
                    type="button"
                    onClick={() => setShippingTime(time.id)}
                    className="flex w-full items-center gap-3 py-4 text-right transition hover:bg-gray-50 px-2 rounded-md h-15"
                  >
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-full border transition ${
                        shippingTime === time.id
                          ? "border-(--primary-color) bg-(--primary-color)"
                          : "border-gray-400 dark:border-gray-600"
                      }`}
                    >
                      {shippingTime === time.id && (
                        <div className="h-2 w-2 rounded-full bg-white" />
                      )}
                    </div>

                    <span
                      className={`text-sm ${
                        shippingTime === time.id
                          ? "font-bold text-gray-900 dark:text-white"
                          : "text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      {time.label}
                    </span>

                    {shippingTime === time.id && (
                      <span className="mr-auto rounded-md bg-violet-100 px-2 py-1 text-[10px] font-semibold text-(--primary-color) dark:bg-violet-500/10">
                        انتخاب شده
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="sticky top-24 h-fit w-full overflow-hidden rounded-2xl border border-gray-300 bg-white transition-colors dark:border-white/10 dark:bg-gray-900 lg:w-80">
            <div className="border-b border-gray-300 p-5 dark:border-white/10">
              <h2 className="font-bold text-gray-800 dark:text-gray-100">
                خلاصه پرداخت
              </h2>
            </div>

            <div className="space-y-4 p-5">
              <div className="flex items-center justify-between text-gray-500 dark:text-gray-400">
                <span className="text-sm">هزینه کالاها</span>

                <div className="flex items-center gap-1">
                  <span className="text-sm">30,699,000</span>
                  <TomanThinIcon className="h-4 w-4" />
                </div>
              </div>

              <div className="flex items-center justify-between text-gray-500 dark:text-gray-400">
                <span className="text-sm">هزینه ارسال</span>

                <div className="flex items-center gap-1">
                  <span className="text-sm">300,000</span>
                  <TomanThinIcon className="h-4 w-4" />
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-dashed border-gray-300 pt-4 dark:border-white/10">
                <span className="text-sm font-bold text-gray-800 dark:text-gray-100">
                  مبلغ نهایی
                </span>

                <div className="flex items-center gap-1 font-black text-gray-900 dark:text-white">
                  <span>30,999,000</span>
                  <TomanIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                </div>
              </div>
            </div>

            <div className="p-4 pt-0">
              <Link href="/payment" className="flex w-full items-center justify-center btn-primary font-medium p-3">
                اقدام به پرداخت
              </Link>
            </div>
          </div>
        </div>
      </Container>

      {isAddressModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={closeAddressModal}
        >
          <div
            dir="rtl"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-gray-300 bg-white shadow-2xl dark:border-white/10 dark:bg-gray-900"
          >
            <div className="flex items-center justify-between border-b border-gray-300 p-5 dark:border-white/10">
              <div>
                <h2
                  id="address-modal-title"
                  className="text-lg font-black text-gray-900 dark:text-white"
                >
                  انتخاب آدرس ارسال
                </h2>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  سفارش به کدام آدرس ارسال شود؟
                </p>
              </div>

              <button
                type="button"
                onClick={closeAddressModal}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-500 transition hover:bg-red-100 dark:bg-red-500/10 dark:hover:bg-red-500/20"
              >
                <X />
              </button>
            </div>

            <div className="max-h-[55vh] space-y-3 overflow-y-auto p-5">
              {addresses.length > 0 ? (
                addresses.map((address, index) => (
                  <button
                    key={address.id ?? index}
                    type="button"
                    onClick={() => setAddressIndex(index)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-4 text-right transition ${
                      addressIndex === index
                        ? "border-(--primary-color) bg-violet-50 ring-1 ring-(--primary-color) dark:bg-violet-500/10"
                        : "border-gray-300 hover:border-violet-200 hover:bg-gray-50 dark:border-white/10 dark:hover:border-violet-500/30 dark:hover:bg-white/[0.03]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        addressIndex === index
                          ? "border-(--primary-color) bg-(--primary-color) text-white"
                          : "border-gray-300 dark:border-gray-700"
                      }`}
                    >
                      {addressIndex === index && <Check />}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="mb-2 flex flex-wrap items-center gap-2 font-bold text-gray-800 dark:text-gray-100">
                        {address.name}

                        {addressIndex === index && (
                          <span className="rounded-md bg-violet-100 px-2 py-1 text-[10px] font-medium text-(--primary-color) dark:bg-violet-500/10">
                            انتخاب‌شده
                          </span>
                        )}
                      </span>

                      <span className="block text-sm leading-7 text-gray-600 dark:text-gray-400">
                        {address.address}
                      </span>
                    </span>
                  </button>
                ))
              ) : (
                <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
                  هنوز آدرسی ثبت نکرده‌اید.
                </p>
              )}
            </div>

            <div className="border-t border-gray-300 p-4 dark:border-white/10">
              <button
                type="button"
                onClick={closeAddressModal}
                className="w-full btn-primary p-3 font-medium"
              >
                تأیید آدرس
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
