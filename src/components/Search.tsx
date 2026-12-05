import { Button } from "./ui/button";

const searchFields = [
  { name: "location", label: "Location", placeholder: "Address, City or Zip" },
  { name: "duration", label: "Date/Duration", placeholder: "Anytime, 3 Days" },
  { name: "budget", label: "Budget", placeholder: "$0-$3000" },
  { name: "people", label: "People", placeholder: "4-11" },
];

const Search = () => {
  return (
    <div>
      <form
        action="/destinations"
        method="GET"
        className="absolute inset-x-0 bottom-0 z-10 mx-auto grid max-w-7xl grid-cols-2 bg-white/20 backdrop-blur-md md:grid-cols-[1fr_1fr_1fr_1fr_auto]"
      >
        {searchFields.map((field) => (
          <label
            key={field.name}
            className="flex min-w-0 cursor-text flex-col justify-center border-r border-white/20 px-3 py-4 text-white sm:px-6"
          >
            <span className="text-sm font-medium">{field.label}</span>
            <input
              name={field.name}
              placeholder={field.placeholder}
              className="mt-0.5 w-full min-w-0 bg-transparent text-sm text-white placeholder:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
            />
          </label>
        ))}
        <Button
          type="submit"
          className="col-span-2 h-auto rounded-none bg-cyan-600 px-12 py-5 text-sm hover:bg-cyan-700 md:col-span-1"
        >
          Search
        </Button>
      </form>
    </div>
  );
};

export default Search;
