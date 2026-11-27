export default function Loading() {
  return (
    <div className="container mx-auto px-6 py-20">
      <div className="max-w-xl mx-auto text-center space-y-4 mb-12">
        <div className="skeleton h-4 w-32 mx-auto rounded-full" />
        <div className="skeleton h-10 w-72 mx-auto rounded-xl" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="skeleton h-72 rounded-2xl" />
        <div className="skeleton h-72 rounded-2xl" />
        <div className="skeleton h-72 rounded-2xl" />
      </div>
    </div>
  );
}
