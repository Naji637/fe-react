"use client";

import Button from "@/components/Button";
import Table from "@/components/Table";
import TextField from "@/components/TextField";
import axios from "axios";

import {
  Book,

  useCreateBorrowingMutation,
  useBorrowingsQuery,
  useUpdateReturnDateMutation,
  BookHub,
  Borrowing,
  ReturnBorrowing,
} from "@/hooks/useBorrowing";

import React, { useEffect, useState } from "react";
import { showDate } from "../helper/dateIndo";
import ModalTglBalik from "@/components/ModalTglBalik";

import ModalError from "@/components/ModalError";
import { useGetKondisiByBarcode } from "@/hooks/useBook";
import { useConditionsQuery } from "@/hooks/useCondition";

import { ModalManage } from "@/components/ModalManage";

export default function Page() {
  const [membershipNumber, setMembershipNumber] = useState<string>("");
  const [dataTglBalik, setDataTglBalik] = useState<
    ReturnBorrowing | null | undefined
  >(undefined);
  const [PinjamanId, setPinjamanId] = useState<string | null>(null);
  const { data, isLoading } = useBorrowingsQuery(membershipNumber);
  const [barcode, setBarcode] = useState<string>("");
  // const { data: dataBuku } = useBookHubQuery(barcode);
  const createBorrowing = useCreateBorrowingMutation();
  const returnBorrowing = useUpdateReturnDateMutation();
  const [messageError, setMessageError] = useState<string | null>(null);
  const { data: dataKondisiByBarcode, isLoading: isLoadingKondisi } =
    useGetKondisiByBarcode(barcode);
  const {data:dataCondition}=useConditionsQuery()
  const [returnConditionId, setReturnConditionId] = useState("")
  const [isOpen,setIsOpen]=useState(false)
  useEffect(() => {
    (function setInitialReturnConditionId() {
      if (dataCondition !== undefined) {
        setReturnConditionId(() =>dataCondition.length!==0 ? String(dataCondition?.[0].id):"")
        }
    })()
  }, [dataCondition])

  console.log("data", data?.borrowing)
 console.log(data ===undefined ? []: data?.borrowing !== null ? data?.borrowing:[])
  return (
    <div className="flex flex-col">
      <div className="flex justify-between p-5 ">
        <div className="flex flex-col ">
          <h1 className="text-2xl font-medium ">Pinjaman</h1>
          <p className="text-muted">Kelola data pinjaman perpustaakan.</p>
        </div>

        <div className="flex items-center "></div>
      </div>
      {isLoading && isLoadingKondisi && (
        <div>
          <h1>sedang menunggu data</h1>
        </div>
      )}
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-5 w-screen">
          <div className="flex items-end gap-4">
            <TextField
              label="Membership Number"
              value={membershipNumber}
              onChange={(value) => {
                setMembershipNumber(value as string);
              }}
            />
            <div className="text-xl font-medium ">
              {data?.name !== undefined && <div>{data.name}</div>}
            </div>
          </div>

          {dataTglBalik !== undefined && (
            <ModalTglBalik
              initial={dataTglBalik}
              isSubmiting={updateTglBalik.isPending}
              onClose={() => setDataTglBalik(undefined)}
              onSubmit={(payload) => {
                {
                  updateTglBalik.mutate(
                    {
                      id:String(PinjamanId),
                      payload,
                    },
                    { onSuccess: () => setDataTglBalik(undefined) },
                  );
                }
              }}
            />
          )}

          <div className="flex items-end gap-20">
            <div className="flex items-end gap-4">

              <div className="text-xl font-medium ">
                {/*{dataBuku?.title !== undefined && <div>{dataBuku.title}</div>}*/}
              </div>
            </div>

            <Button
              onClick={()=>setIsOpen(!isOpen)}
              type="submit"
              variant="primary"
            >
              Manage
            </Button>
            {isOpen && data!==undefined && data !== null && (<ModalManage
              onClose={() => setIsOpen(false)}
              initial={data.id}
              isSubmiting={createBorrowing.isPending}
              onSubmitBorrowing={(payload) => {
                createBorrowing.mutate(
                  payload,
                  {
                    onSuccess:()=>setIsOpen(!isOpen)
                  }
                )
              }}
              onSubmitReturn={(payload) => {
                returnBorrowing.mutate(
                  payload,
                  {onSuccess:()=>setIsOpen(!isOpen)}
                )
              }}
            />)}
          </div>
          {messageError !== null && (
            <ModalError
              onClose={() => setMessageError(null)}
              message={messageError}
            />
          )}
          <div className="w-screen">
            <Table<Borrowing>
              data={data ===undefined ? []: data?.borrowing !== null && data?.borrowing !== undefined ? data.borrowing:[]}
              keyFor={(p) => String(p.id)}
              column={[
                { header: "No", content: (_, i) => i + 1 },
                { header: "title", content: (c, _) => c.book_hub.book.title },
                {
                  header: "Tanggal Pinjam",
                  content: (c, _) => showDate(c.borrow_date),
                },
                {
                  header: "Book's Condition",
                  content: (c, _) => c.condition.condition,
                },
              ]}
            ></Table>

          </div>
        </div>
      </div>
    </div>
  );
}
