import { Schema, model, Document } from "mongoose";

export interface ITable extends Document {
  name: string;
  seats: number;
  label?: string;
}

const tableSchema = new Schema<ITable>({
  name: { type: String, required: true, unique: true },
  seats: { type: Number, required: true },
  label: { type: String },
});

export const TableModel = model<ITable>("Table", tableSchema);
