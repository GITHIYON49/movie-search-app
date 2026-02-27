import { Loader2 } from "lucide-react";

function Spinner() {
  return (
    <>
      <div className="w-full h-[80vh] flex items-center justify-center">
        <Loader2 className="size-10 animate-spin text-green-500" />
      </div>
    </>
  );
}

export default Spinner;
