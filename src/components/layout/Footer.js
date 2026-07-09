

function Footer() {
  return (
    <footer className="mt-20 mb-5 flex justify-between rounded-[10px] bg-[#304ffe] px-8 py-6 text-white">
      <div className="w-[70%] pe-8 mr-2 text-justify">
        <h3 className="mb-2.5 text-[1.4rem] font-bold">
          سامانه خرید و فروش املاک
        </h3>

        <p>
          سامانه‌ای امن و راحت برای خرید و فروش املاک شما در سراسر ایران. بهترین
          بستر برای ثبت آگهی، خرید و فروش و ارتباط با مشاوران حرفه‌ای.
        </p>
      </div>

      <div className="ps-8 ml-2">
        <ul className="list-disc list-inside space-y-2">
          <li>تعرفه قانونی</li>
          <li>دسترسی سریع</li>
          <li>مشاورین خبره</li>
          <li>قولنامه محضری</li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
