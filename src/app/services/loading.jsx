import getAllPosts from "@/lib/getAllPosts";

const loading = () => {
  return (
    <div className="grid grid-cols-3 gap-5">
      {[2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3].map((post, i) => {
        return (
          <div
            key={i}
            className="animate-pulse flex space-x-4 p-4 bg-white shadow-lg rounded-lg"
          >
            <div className="flex-1 space-y-4 py-1">
              <div className="h-4 bg-gray-300 rounded "></div>
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              <div className="space-y-2">
                <div className="h-10 px-14 inline-block bg-gray-300 rounded"></div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default loading;
