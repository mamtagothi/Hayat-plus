function AddInvoice ({onBack}) {
    return (<>
    <div className="p-4 md:p-6">
              <div className="flex items-center gap-4 sticky top-0 bg-gray-100 z-10 py-4">
        <button
          type="button"
          onClick={onBack}
          className="p-2 text-black border border-blue-300 rounded hover:bg-blue-200 transition"
        >
          <IoMdArrowRoundBack className="text-2xl" />
        </button>
        <h2 className="text-xl md:text-2xl font-bold">
          IPD Daily Rounds
        </h2>
      </div>
        <h1>add Invoice form</h1>
    </div>
    </>);
}

export default AddInvoice;
