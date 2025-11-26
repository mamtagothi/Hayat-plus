import useStaffTransactionVM from "../../../viewmodels/sub admin/useStaffTransactionVM";

function AllTransaction () {

    const  { allTransaction }  = useStaffTransactionVM();

    console.log(allTransaction,  "all trans data");
    

    return ( 
        <h1>
            all transaction section
        </h1>
     );
}

export default AllTransaction;