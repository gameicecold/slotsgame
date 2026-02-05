/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// const {ccclass, property} = cc._decorator;
// 
// @ccclass
// export class RoadUtils {
//     private constructor(){
//     }
// 
//     private static _inst:RoadUtils;
//     public static get inst():RoadUtils{
//         if(!RoadUtils._inst){
//             RoadUtils._inst = new RoadUtils();
// 
//         }
// 
//         return this._inst;
//     }
//     public static getInst():RoadUtils{
//         if(!RoadUtils._inst){
//             RoadUtils._inst = new RoadUtils();
// 
//         }
// 
//         return this._inst;
//     }
// 
//     private bigRoadColNumMax:number = 0;
// 
//     // private roadData:Array<any> = [];// 数组元素[庄, 闲]
//     private roadZhuData:Array<any> = [];// 存放珠盘路的结果（1：庄赢 0：和  -1：闲赢）
//     
//     private roadBigData:Array<any>=[];       // 存放大路数据（1维代表行数，从0开始  2维代表列数，从0开始  3维[0]代表结果1--庄 0--无 -1：闲 3维[1]代表和的结果数字）
//     // private roadBigEyeData:Array<any>=[];   // 存放大眼路数据
//     // private roadSmallData:Array<any> = [];  // 存放小路数据
//     // private roadCockData:Array<any> = [];   // 存放曱甴路数据
//     private roadBigDataNoRow:Array<any> = [];// 存放大路数据（未换行）
// 
// 
// 
//     /***
//      * 处理路子数据
//      * 默认显示珠仔路与大路
//      * @param mRoadData--原始路单数据
//      * @param mBigEyeShow --是否显示大眼路
//      * @param mSmallShow  --是否显示小路
//      * @param mCockShow   --是否显示曱甴路
//      */
//     public toHandleRoadData(mRoadData:Array<any>, mBigEyeShow:boolean=false, mSmallShow:boolean=false, mCockShow:boolean=false):void{
//         let mRoadZhuData:Array<any>   = this.toHandleZhuRoadData(mRoadData);
//     }
// 
//     // 处理珠仔路数据 mRoadData--原始路单数据
//     public toHandleZhuRoadData(mRoadData:Array<any>):Array<any>{
//         let mRoadZhuData:Array<any> = [];
//         for(let mi:number=0; mi<mRoadData.length; mi++){
//             if(mRoadData[mi][0]==mRoadData[mi][1]){
//                 mRoadZhuData.push(ENUM_RES_ROAD.RES_GRE);
//             }
//             else if(mRoadData[mi][0]>mRoadData[mi][1]){
//                 mRoadZhuData.push(ENUM_RES_ROAD.RES_RED);
//             }
//             else{
//                 mRoadZhuData.push(ENUM_RES_ROAD.RES_BLU);
//             }
//         }
// 
//         this.roadZhuData = mRoadZhuData;
//         return mRoadZhuData;
//     }
// 
//     // 处理大路数据
//     public toHandleBigRoadData(mRoadArr:Array<any>):Array<any>{
//         // 大路数字数组，不换行，只用来存储[庄闲结果, 和的次数]
//         let mRoadNoRowBigArr:Array<any> = [];
//         let mColNumMax:number = 0;     
//         let mLastRoadType:number = 0;
// 
//         // 处理珠盘路数组，保存大路数组中的数字，不涉及换行
//         for(let mi:number=0; mi<mRoadArr.length; mi++){
//             mLastRoadType = this.toHandleBigSingleData(mRoadArr[mi], mLastRoadType, mRoadNoRowBigArr);
//         }
//         mColNumMax = this.bigRoadColNumMax;
// 
//         let mRoadBigArr:Array<any> = [];
//         let mi:number = 0;
//         let mj:number = 0;
//         for(mi = 0; mi<6; mi++){
//             if(!mRoadBigArr[mi]){
//                 mRoadBigArr[mi] = [];
//             }
//             for(mj=0; mj<mColNumMax; mj++){
//                 mRoadBigArr[mi][mj] = [0, 0];
//             }
//         }
//         
//         let mTopShow:boolean = false;
//         let mMaxCol:number = 0;
//         for(mi=0; mi<mRoadNoRowBigArr.length; mi++){
//             let mSubNum:number = 0;
//             let mRowNum:number = 0;
//             let mLineChange:boolean = false;
//             for(mj=0; mj<mRoadNoRowBigArr[mi].length; mj++){
//                 if(!mTopShow){
//                     if(!mLineChange){
//                         if(mj<6 && mRoadBigArr[mj][mi] && mRoadBigArr[mj][mi][0]==0){
//                             mRoadBigArr[mj][mi] = mRoadNoRowBigArr[mi][mj];
//                         }
//                         else{
//                             mSubNum ++;
//                             mLineChange = true;
//                             mRowNum = mj>1?mj-1:0;
//                             if(mj-mSubNum>=0){
//                                 mRoadBigArr[mj-mSubNum][mi+mSubNum] = mRoadNoRowBigArr[mi][mj];
//                                 if(mi+mSubNum>mMaxCol){
//                                     mMaxCol = mi+mSubNum;
//                                 }
//                             }
//                             else{
//                                 if(mj==0){
//                                     mTopShow = true;
//                                 }
//                                 mRoadBigArr[0][mi+mSubNum] = mRoadNoRowBigArr[mi][mj];
//                                 if(mi+mSubNum>mMaxCol){
//                                     mMaxCol = mi+mSubNum;
//                                 }
//                             }
//                         }
//                     }
//                     else{
//                         mSubNum ++;
//                         mRoadBigArr[mRowNum][mi+mSubNum] = mRoadNoRowBigArr[mi][mj];
//                         if(mi+mSubNum>mMaxCol){
//                             mMaxCol = mi+mSubNum;
//                         }
//                     }
//                 }
//                 else{
//                     mRoadBigArr[0][mMaxCol+1] = mRoadNoRowBigArr[mi][mj];
//                     mMaxCol = mMaxCol+1;
//                 }
//             }
//         }
//         
//         this.roadBigDataNoRow = mRoadNoRowBigArr;
//         this.roadBigData = mRoadBigArr;
// 
//         return mRoadBigArr;
//     }
// 
//     // mRoadRes：大路结果   1：庄，-1：闲， 0：和
//     private toHandleBigSingleData(mRoadRes:number, mLastRoadType:number, mRoadNoRowBigArr:Array<any>):number{
//         let mRowNum:number;
//         let mColNum:number;
//         let mTieNum:number = 0;
//         let mColNumMax:number = this.bigRoadColNumMax;
//         if(mRoadNoRowBigArr.length>=1){
//             mRowNum = mRoadNoRowBigArr.length-1;
//             mColNum = mRoadNoRowBigArr[mRowNum].length-1;
//             mTieNum = mRoadNoRowBigArr[mRowNum][mColNum][1];
//             if(mRowNum+mRoadNoRowBigArr[mRowNum].length>mColNumMax){
//                 mColNumMax = mRowNum+mRoadNoRowBigArr[mRowNum].length;
//             }
//         }
//         else{
//             mRowNum = 0;
//             mColNum = 0;
//             mTieNum = 0;
//             mColNumMax = 0;
//         }
// 
//         switch(mRoadRes){
//             // 0：和
//             case ENUM_RES_ROAD.RES_GRE:
//                 mTieNum++;
// 
//                 let mLen:number;
//                 if(mRoadNoRowBigArr[mRowNum]){
//                     mLen = mRoadNoRowBigArr[mRowNum].length;
//                     if(mLen>=1){
//                         mRoadNoRowBigArr[mRowNum][mLen-1][1] = mTieNum;
//                     }
//                 }
//                 break;
//             // 1：庄
//             case ENUM_RES_ROAD.RES_RED:
//                 if(mLastRoadType==ENUM_RES_ROAD.RES_BLU){
//                     mRowNum++;
//                     mColNum = 0;
//                 }
//                 else if(mLastRoadType==ENUM_RES_ROAD.RES_RED){
//                     mColNum++;
//                 }
//                 
//                 if(!mRoadNoRowBigArr[mRowNum]){
//                     mRoadNoRowBigArr[mRowNum] = [];
//                 }
//                 mTieNum = 0;
//                 mRoadNoRowBigArr[mRowNum].push([1, mTieNum]);
//                 mLastRoadType = ENUM_RES_ROAD.RES_RED;
// 
//                 if(mRowNum+mRoadNoRowBigArr[mRowNum].length>mColNumMax){
//                     mColNumMax = mRowNum+mRoadNoRowBigArr[mRowNum].length;
//                 }
//                 break;
//             // -1：闲
//             case ENUM_RES_ROAD.RES_BLU:
//                 if(mLastRoadType==ENUM_RES_ROAD.RES_RED){
//                     mRowNum++;
//                     mColNum = 0;
//                 }
//                 else if(mLastRoadType==ENUM_RES_ROAD.RES_BLU){
//                     mColNum++;
//                 }
// 
//                 if(!mRoadNoRowBigArr[mRowNum]){
//                     mRoadNoRowBigArr[mRowNum] = [];
//                 }
//                 mTieNum = 0;
//                 mRoadNoRowBigArr[mRowNum].push([-1, mTieNum]);
//                 mLastRoadType = ENUM_RES_ROAD.RES_BLU;
//                 if(mRowNum+mRoadNoRowBigArr[mRowNum].length>mColNumMax){
//                     mColNumMax = mRowNum+mRoadNoRowBigArr[mRowNum].length;
//                 }
//                 break;
//             default:
//                 break;
//         }
//         this.bigRoadColNumMax = mColNumMax;
//         return mLastRoadType;
//     }// end toHandleBigSingleData
// 
// 
//     /**
//      * 大眼路、小路、蟑螂路的处理   BE--BigEye  S--Small C--COCK
//      * @param mRefStartRow：参照点的起始行
//      * @param mRefStartCol：参照点的起始列
//      * @param mRefColF：参照列（首行）
//      * @param mRefColS：参照列（其他行）
//      */
//     public toHandleBESCRoadRes(mRefStartRow:number, mRefStartCol:number, mRefColF:number, mRefColS:number):Array<any>{
//         let mRoadNoRowResArr:Array<any> = this.toHanleBESCRoadNoRow(mRefStartRow, mRefStartCol, mRefColF, mRefColS);
//         if(!mRoadNoRowResArr){
//             return null;
//         }
// 
//         let mRoadNum:number= mRoadNoRowResArr[0];
//         let mColNumMax:number = mRoadNoRowResArr[1];
//         let mLastRoadType:number = mRoadNoRowResArr[2];
//         // 大路数字数组，不换行，只用来存储 [红蓝结果 1--红  -1--蓝]
//         let mRoadNoRowBigEyeArr:Array<any> = mRoadNoRowResArr[3];
// 
//         // 将不换行数组中的数值转换到正确显示的数组
//         if(mRoadNum<=0){
//             return null;
//         }
//         let mRoadRowArr:Array<any> = [];
//         let mi:number = 0;
//         let mj:number = 0;
//         for(mi = 0; mi<6; mi++){
//             if(!mRoadRowArr[mi]){
//                 mRoadRowArr[mi] = [];
//             }
//             for(mj=0; mj<mColNumMax; mj++){
//                 mRoadRowArr[mi][mj] = 0;
//             }
//         }
//         
//         let mTopShow:boolean = false;
//         let mMaxCol:number = 0;
//         for(mi=0; mi<mRoadNoRowBigEyeArr.length; mi++){
//             let mSubNum:number = 0;
//             let mRowNum:number = 0;
//             let mLineChange:boolean = false;
//             for(mj=0; mj<mRoadNoRowBigEyeArr[mi].length; mj++){
//                 if(!mTopShow){
//                     if(!mLineChange){
//                         if(mj<6 && mRoadRowArr[mj][mi]==0){
//                             mRoadRowArr[mj][mi] = mRoadNoRowBigEyeArr[mi][mj];
//                         }
//                         else{
//                             mSubNum ++;
//                             mLineChange = true;
//                             mRowNum = mj>1?mj-1:0;
//                             if(mj-mSubNum>=0){
//                                 mRoadRowArr[mj-mSubNum][mi+mSubNum] = mRoadNoRowBigEyeArr[mi][mj];
//                                 if(mi+mSubNum>mMaxCol){
//                                     mMaxCol = mi+mSubNum;
//                                 }
//                             }
//                             else{
//                                 if(mj==0){
//                                     mTopShow = true;
//                                 }
//                                 mRoadRowArr[0][mi+mSubNum] = mRoadNoRowBigEyeArr[mi][mj];
//                                 if(mi+mSubNum>mMaxCol){
//                                     mMaxCol = mi+mSubNum;
//                                 }
//                             }
//                         }
//                     }
//                     else{
//                         mSubNum ++;
//                         mRoadRowArr[mRowNum][mi+mSubNum] = mRoadNoRowBigEyeArr[mi][mj];
//                         if(mi+mSubNum>mMaxCol){
//                             mMaxCol = mi+mSubNum;
//                         }
//                     }
//                 }
//                 else{
//                     mRoadRowArr[0][mMaxCol+1] = mRoadNoRowBigEyeArr[mi][mj];
//                     mMaxCol = mMaxCol+1;
//                 }
//             }
//         }
//         
//         return mRoadRowArr;
//     }
// 
//     // 处理不换行的大路数据
//     // ※ 推算使用的是换行之前的大路数据 ※
//     private toHanleBESCRoadNoRow(mRefStartRow:number, mRefStartCol:number, mRefColF:number, mRefColS:number):Array<any>{
//         let mRoadDataArr:Array<any> = this.roadBigDataNoRow;
// 
//         // cc.log("mRoadDataArr:", ...mRoadDataArr);
//         // 大路数字数组，不换行，只用来存储 [红蓝结果 1--红  -1--蓝]
//         let mRoadNoRowBigEyeArr:Array<any> = [];
//         let mColNumMax:number = 0;
//         let mLastRoadType:number = 0;
//         let mRowNum:number = 0;
//         let mColNum:number = 0;
// 
//         let mStartRow:number = mRefStartRow-1;
//         let mStartCol:number = mRefStartCol-1;
// 
//         let mColLenMax = mRoadDataArr.length;
//         let mRoadNum:number = 0;
// 
//         // cc.log("======mStartRow:", mStartRow, "======mStartCol:", mStartCol);
//         for(let mi:number=mStartCol; mi<mColLenMax; mi++){
//             // 参照的起始点是否存在
//             let mRefStartHave:boolean  = mRoadDataArr[mStartCol][mStartRow]?true:false;
//             let mRowVar:number = mRoadNum==0?mStartRow:0;
//             // 路子数>0 或 第一个参照点不存在
//             if(mRoadNum!=0 || (mi>mStartCol&&!mRefStartHave) ){
//                 mRowVar = 0;
//             }
//             else{
//                 mRowVar = mStartRow;
//             }
// 
//             
//             let mRowLen:number = mRoadDataArr[mi].length;
//             for(let mj:number=mRowVar; mj<mRowLen; mj++){
//                 if(mRoadDataArr[mi][mj][0]!=0){
//                     let mRes:number = 0;
//                     switch(mj){
//                         // 看齐整 齐整为红（1），不齐整为蓝（-1）
//                         case 0:
//                             let mQZ:boolean = true;
//                             if(mRoadDataArr[mi-1].length==mRoadDataArr[mi-mRefColF].length){
//                                 mQZ = true;
//                             }
//                             else{
//                                 mQZ = false;
//                             }
// 
//                             if(!mQZ){
//                                 mRes = ENUM_RES_ROAD.RES_BLU;
//                             }
//                             else{
//                                 mRes = ENUM_RES_ROAD.RES_RED;
//                             }
// 
//                             if(mRoadNum!=0 && mLastRoadType!=mRes){
//                                 mRowNum++;
//                             }
//                             if(!mRoadNoRowBigEyeArr[mRowNum]){
//                                 mRoadNoRowBigEyeArr[mRowNum] = [];
//                                 mColNum = 0;
//                             }
// 
//                             mLastRoadType = mRes;
//                             mRoadNoRowBigEyeArr[mRowNum].push(mRes);
//                             if(mRowNum+mRoadNoRowBigEyeArr[mRowNum].length>mColNumMax){
//                                 mColNumMax = mRowNum+mRoadNoRowBigEyeArr[mRowNum].length;
//                             }
//                             break;
//                         // 看有无 有为红（1），无为蓝（-1）
//                         case 1:
//                             // 有--存在并且不为0
//                             if(mRoadDataArr[mi-mRefColS][mj]&&mRoadDataArr[mi-mRefColS][mj][0]!=0){
//                                 mRes = ENUM_RES_ROAD.RES_RED;
//                             }
//                             // 无
//                             else{
//                                 mRes = ENUM_RES_ROAD.RES_BLU;
//                             }
// 
//                             if(mRoadNum!=0 && mLastRoadType!=mRes){
//                                 mRowNum++;
//                             }
//                             if(!mRoadNoRowBigEyeArr[mRowNum]){
//                                 mRoadNoRowBigEyeArr[mRowNum] = [];
//                                 mColNum = 0;
//                             }
// 
//                             mLastRoadType = mRes;
//                             mRoadNoRowBigEyeArr[mRowNum].push(mRes); 
//                             if(mRowNum+mRoadNoRowBigEyeArr[mRowNum].length>mColNumMax){
//                                 mColNumMax = mRowNum+mRoadNoRowBigEyeArr[mRowNum].length;
//                             }
//                             break;
//                         // 看直落 直落为红（1），非直落为蓝（-1）
//                         default:
//                             // 直落--存在或者都不存在
//                             if((mRoadDataArr[mi-mRefColS][mj-1] && mRoadDataArr[mi-mRefColS][mj])
//                             || (!mRoadDataArr[mi-mRefColS][mj-1] && !mRoadDataArr[mi-mRefColS][mj])){
//                                 mRes = ENUM_RES_ROAD.RES_RED;
//                             }
//                             // 非直落
//                             else{
//                                 mRes = ENUM_RES_ROAD.RES_BLU;
//                             }
// 
//                             if(mRoadNum!=0 && mLastRoadType!=mRes){
//                                 mRowNum++;
//                             }
//                             if(!mRoadNoRowBigEyeArr[mRowNum]){
//                                 mRoadNoRowBigEyeArr[mRowNum] = [];
//                                 mColNum = 0;
//                             }
// 
//                             mLastRoadType = mRes;
//                             mRoadNoRowBigEyeArr[mRowNum].push(mRes);  
//                             if(mRowNum+mRoadNoRowBigEyeArr[mRowNum].length>mColNumMax){
//                                 mColNumMax = mRowNum+mRoadNoRowBigEyeArr[mRowNum].length;
//                             }
//                             break;
//                     }
//                     mRoadNum++;
//                 }
//                 else{
//                     if(0==mRoadNum){
//                         mStartRow = 0;
//                         mRowVar   = 0;
//                         break;
//                     }
//                 }
//                 
//             }
//         }
// 
//         return [mRoadNum, mColNumMax, mLastRoadType, mRoadNoRowBigEyeArr];
//     }
//     
// 
//     private getColLenMax(mRoadArr:Array<any>):number{
//         let mColLenMax:number = mRoadArr[0].length;
//         for(let mi:number=1; mi<mRoadArr.length; mi++){
//             if(mRoadArr[mi].length>mColLenMax){
//                 mColLenMax = mRoadArr[mi].length;
//             }
//         }
//         return mColLenMax;
//     }
// 
//     /**
//      * 问路推算 
//      * @param mRoadNext：下个路的类型   1--庄 -1--闲
//      */
//     public nextRoad(mRoadNext:number):Array<any>{
//         let mTempRoad:Array<any> = [];
//         let mResRoad:Array<any> = [];
//         for(let mi:number=0; mi<this.roadZhuData.length; mi++){
//             mTempRoad.push(this.roadZhuData[mi]);
//         }
//         mTempRoad.push(mRoadNext);
// 
//         this.toHandleBigRoadData(mTempRoad);
// 
//         // 大眼路
//         let mRoadNoRowResArr:Array<any> = this.toHanleBESCRoadNoRow(2, 2, 2, 1);
//         if(!mRoadNoRowResArr){
//             return mResRoad;
//         }
//         let mLastRoadType:number = mRoadNoRowResArr[2];
//         mResRoad.push(mLastRoadType);
// 
// 
//         // 小路
//         mRoadNoRowResArr = this.toHanleBESCRoadNoRow(2, 3, 3, 2);
//         if(!mRoadNoRowResArr){
//             return mResRoad;
//         }
//         mLastRoadType = mRoadNoRowResArr[2];
//         mResRoad.push(mLastRoadType);
// 
// 
//         // 曱甴
//         mRoadNoRowResArr = this.toHanleBESCRoadNoRow(2, 4, 4, 3);
//         if(!mRoadNoRowResArr){
//             return mResRoad;
//         }
//         mLastRoadType = mRoadNoRowResArr[2];
//         mResRoad.push(mLastRoadType);
// 
//         return mResRoad;
//     }
// }
// 
// 
// export enum ENUM_RES_ROAD{
//     RES_RED = 1,    // 庄、红
//     RES_BLU = -1,   // 闲、蓝
//     RES_GRE = 0,     // 和、绿
// 
//     ROAD_ROW = 6,       // 路子行数
//     ROAD_COL_ZHU = 8,   // 珠仔路列数
//     ROAD_COL_BIG = 24,  // 大路列数
//     ROAD_COL_BESC = 12, // 大眼路、小路、曱甴路列数
//     
// 
// 
//     ROAD_TYPE_ZHU = 0,      // 珠仔路
//     ROAD_TYPE_BIG = 1,      // 大路
//     ROAD_TYPE_BIG_EYE = 2,  // 大眼路
//     ROAD_TYPE_SMALL   = 3,  // 小路
//     ROAD_TYPE_COCK    = 4,  // 曱甴路
// 
//     START_ROW_BIG_EYE = 2,      // 大眼路起始行数
//     START_COL_BIG_EYE = 2,      // 大眼路起始列数
//     REF_COL_FIRST_BIGY_EYE = 2, // 大眼路参照列（首行）
//     REF_COL_SECOND_BIGY_EYE = 1,// 大眼路参照列（其他行）
// 
//     START_ROW_SMALL = 2,    // 小路起始行数
//     START_COL_SMALL = 3,    // 小路起始列数
//     REF_COL_FIRST_SMALL =3, // 小路参照列（首行）
//     REF_COL_SECOND_SMALL=2, // 小路参照列（其他行）
// 
//     START_ROW_COCK = 2,     // 曱甴路起始行数
//     START_COL_COCK = 4,     // 曱甴路起始列数 
//     REF_COL_FIRST_COCK =4,  // 曱甴路参照列（首行）
//     REF_COL_SECOND_COCK =3, // 曱甴路参照列（其他行）
// }
