"use client"

import {BorrowingRequest,Borrowing, ManageBorrowingBooks,  bookHubQuery, BorrowingBookRequest, ReturnBorrowing, ReturnBookHub} from "@/hooks/useBorrowing";
import SelectBox,{DataProps} from "@/components/SelectBox"
import React,{ useState,useEffect } from "react";
import TextField from "./TextField";
import Table from "./Table";
import Button from "./Button";
import { Conditions, useConditionsQuery } from "@/hooks/useCondition";
import { log } from "node:console";
import { useQueryClient } from "@tanstack/react-query";




interface ModalManageProps{
  initial: string
  onClose:()=>void;
  isSubmiting:boolean;
  onSubmit:(payload:BorrowingRequest | ReturnBorrowing )=>void
}

function convertToDataSelect(data: Conditions[]): DataProps[] {
  const dataSelectBox: DataProps[] = [];
  data.map((item) => {
    dataSelectBox.push({ label: item.condition, value: String(item.id) });
  });
  return dataSelectBox;
}


export function ModalManage({ onClose,onSubmit,isSubmiting,initial}: ModalManageProps) {
  const [selectType, setSelectType] = useState("borrowing")
  const data = [{ label: "borrowing", value: "borrowing" }, { label: "return", value: "return" }]
  const [barcode, setBarcode] = useState<string>("");
  const { data: dataCondition, isLoading } = useConditionsQuery();
  // const { data: dataTableBorrowing, isLoading: isLoadingBookhubs } = useBookHubQuery(barcode)
  const [scannedBooks, setScannedBooks] = useState<ManageBorrowingBooks[]>([])
  const queryClient = useQueryClient()
  const [messageError, setMessageError] = useState<string | null>(null)
  const bookHubIds: BorrowingBookRequest[] = [];
  const returnBookHubs: ReturnBookHub[] = [];
  const [latestCondition, setLatestCondition] = useState("");

console.log("llllll",latestCondition)
  for (let i = 0; i < scannedBooks.length; i++) {
    const item: BorrowingBookRequest = {
      book_hub_id: scannedBooks[i].id,
    };

    bookHubIds.push(item);
  }
  for (let j = 0; j < scannedBooks.length; j++){
    const item: ReturnBookHub = {
      book_hub_id: scannedBooks[j].id,
      return_condition_id:latestCondition

    }
    returnBookHubs.push(item)
  }


  async function handleBarcodeChange(value: string) {

    setBarcode(value)
    if (value.length !== 9) return

    const dataTableBorrowing=await queryClient.fetchQuery(bookHubQuery(value))

    if (dataTableBorrowing !== null && dataTableBorrowing !== undefined) {
      if (scannedBooks.some((book)=>book.title === dataTableBorrowing.title)) {
        setMessageError("Buku yang dipinjam sama")
        return
        }
        setScannedBooks((prev) => [...prev, dataTableBorrowing])
        setBarcode("")
        setMessageError(null)
      } else {
        setMessageError("Buku tidak ditemukan")
      }

}

  useEffect(() => {
    (function setInitialKondisiAkhir() {
      setLatestCondition(() => String(dataCondition?.[0].id));
    })();
    // setInitialKondisiAkhir();
  }, [dataCondition]);

  function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    if(selectType==="borrowing"){ onSubmit({
      member_id: initial,
      books: bookHubIds,

    });
    } else {
      onSubmit({
        member_id: initial,
        return_book_hubs:returnBookHubs,

      });
    }

  }
  if (isLoading) {
    return <div>loading...</div>;
  }

  return(
    <div className="p-5 ">
      <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center bg-black/40 ">
        <div className="bg-white p-5 rounded-[8px] min-w-1/2 ">
          <button onClick={() => onClose()}>X</button>
          <div className="gap-7 px-8 py-5">
            <SelectBox data={data} value={selectType} label="Manage" onChange={(value) => setSelectType(value)} />
            {selectType === "borrowing" && (
              <form onSubmit={handleSubmit}>
                <div className="flex flex-col  my-7">
                  <TextField
                    label="Barcode"
                    value={barcode}
                    onChange={(value) => {
                      handleBarcodeChange(value as string)
                    }}

                  />
                  {messageError && (
                    <p className="text-red-800 mt-2 text-xs">{messageError}</p>
                  )}
                </div>
                <div className="flex flex-col mb-8 h-37.5 w-full" >

                  <Table<ManageBorrowingBooks>

                    data={scannedBooks}
                    keyFor={(m) => String(m.id)}
                    column={[
                      { header: "No", content: (_, i) => i + 1 },
                      { header: "Title", content: (c, _) => c.title },
                      { header: "Condition", content: (c, _) => c.condition }
                    ]}
                  />
                </div>
                <div className="flex  justify-end bottom-0"><Button type="submit" variant="primary"  disabled={isSubmiting}>{isSubmiting ? "Borrowing..." : "Borrow"}</Button></div>
              </form>
            )}
            {selectType === "return" && (
              <form onSubmit={handleSubmit}>
                <div className="flex flex-col  my-7">
                  <TextField
                    label="Barcode"
                    value={barcode}
                    onChange={(value) => {
                   handleBarcodeChange(value as string)
                }}
                  />
                  {messageError && (
                    <p className="text-red-800 mt-2 text-xs">{messageError}</p>
                  )}
                </div>
                <div className="flex flex-col mb-8 h-37.5 w-full">
                  <Table<ManageBorrowingBooks>
                    data={scannedBooks}
                    keyFor={(m) => String(m.id)}
                    column={[
                      { header: "No", content: (_, i) => i + 1 },
                      { header: "Title", content: (c, _) => c.title },
                      {header: "Condition", content: (c, _) => (
                          <div className="flex flex-col gap-7 " >
                        <SelectBox
                          value={latestCondition}
                          onChange={(value) => {
                            setLatestCondition(value);
                          }}
                          data={convertToDataSelect(dataCondition!)}

                        />
                          </div>)
                      }
                    ]}
                  />
                </div>
                <div className="flex justify-end">
                  <Button type="submit" disabled={isSubmiting} variant="warning">
                    {isSubmiting ? "Returning..." : "Return"}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
