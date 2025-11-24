export default function Header() {
  return (
    <>
      <div className="w-full sticky top-0 z-50">
        <div className="flex justify-between items-center bg-[#1b2430] px-3 py-3">
          <h1 className="text-orange-600 text-xl">
            Todo<span className="text-white">App</span>
          </h1>
        </div>
      </div>
    </>
  );
}
