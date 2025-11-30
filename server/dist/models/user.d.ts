import { Document, Model } from 'mongoose';
export interface Iuser extends Document {
    name: string;
    email: string;
    password: string;
}
declare const userModel: Model<Iuser>;
export default userModel;
//# sourceMappingURL=user.d.ts.map