// import { ExternalFun } from "../../../../Script/External/ExternalFun";
// import { MyByteArray } from "../../../../Script/MyByteArray";
// // import { JZGame } from "../../proto/hallServer";
// import { HallDataMgr } from "../External/HallDataMgr";
// import { ProtobufMgr } from "../External/ProtobufMgr";
// import { CMD_Hall_Define } from "../Head/CMD_Hall_Define";
// import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

// export  class KycFrame{
//     private static instance: KycFrame = null;
//     public static getInstance(): KycFrame {
// 		if (null == this.instance) {
// 			this.instance = new KycFrame();
// 			this.instance.onInitData()
// 		}
// 		return this.instance;
//     }

//     onInitData(){
//         ExternalFun.getEventCenter().on("GameMsg", this.onMessageEvent, this);
//     }

//     onMessageEvent(event) {
//         if(CMD_Hall_Define.MDM_LOGIC_LOGON == event.MainCmdID){
//             // cc.log("fewdht1");
//             // if(CMD_Hall_Define.SUB_BIND_THIRDPART == event.SubCmdID){
//             //     cc.log("fewdht2");
//             //     var offset = event.Data.offset;
//             //     var m8:MyByteArray = event.Data;
//             //     var ubuf = ProtobufMgr.getInstance().getUint8ArrayByMyByte(m8,offset);
//             //     var de:JZGame.KycResult = JZGame.KycResult.decode(ubuf);
//             //     cc.log("dfaw0",de);
//             //     if(de.action == JZGame.ActionTpye.DELETE){
//             //         HallDataMgr.getInstance().removeKycInfo(de.ID,de.bindType);
//             //         if(de.ResultCode){
//             //             ExternalFun.getToastLayer().showToast(1.5,de.ResultMsg);
//             //         }else{
//             //             ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("kycFrame_str1"));
//             //         }
                    
//             //         // ExternalFun.getEventCenter().emit("KYC_Del",de);
//             //         ExternalFun.getEventCenter().emit("KYC_List",de);
//             //     }else{
//             //         //需要客户端列表再拉一次
//             //         // HallDataMgr.getInstance().addKycInfo(de.bind,de.bindType);
//             //         if(de.ResultCode){
//             //             ExternalFun.getToastLayer().showToast(1.5,de.ResultMsg);
//             //         }else{
//             //             if(de.bindType == JZGame.KycType.UPI){
//             //                 ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("kycFrame_str2"));
//             //             }else if(de.bindType == JZGame.KycType.PANCODE){
//             //                 ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("kycFrame_str3"));
//             //             }else if(de.bindType == JZGame.KycType.BANK){
//             //                 ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("kycFrame_str4"));
//             //             }
//             //             HallFrame.getInstance().sendKycinfo();
//             //         }
//             //         ExternalFun.getEventCenter().emit("KYC_Add_Result",de);
//             //     }
                
//             // }
//         }
//     }
// }
