import { Table } from "@/db"
import {Schema, model, Document, Types} from "mongoose";

export interface ITable extends Table, Document<Types.ObjectId> {}

const tableSchema = new Schema<ITable>({
  name: { type: String, required: true, unique: true },
  seats: { type: Number, required: true },
  label: { type: String },
});

export const TableModel = model<ITable>("Table", tableSchema);
