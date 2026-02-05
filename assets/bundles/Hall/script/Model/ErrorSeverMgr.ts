import { _decorator, Component, log, sys } from 'cc';
import { BaseFrame } from "../../../../Script/BaseFrame";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { CMD_Error_Info } from "../../../../Script/Head/CMD_GameServer";
import { CMD_Hall_Define } from "../Head/CMD_Hall_Define";


export class ErrorSeverMgr extends Component {
    // private static instance: ErrorSeverMgr = null;
    // public static getInstance(): ErrorSeverMgr {
    //   if (null == this.instance) {
    //     this.instance = new ErrorSeverMgr();
    //     // this.instance.onInitData()
    //   }
    //   return this.instance;
    // }

    // onError(data:CMD_Error_Info){
    //     if(data.dwErrorCode == 100){
    //         BaseFrame.getInstance().CloseSocket();
    //         var token = sys.localStorage.getItem('szGameToken');
    //         if (token) {
    //           //暂时这么做
    //           log("loginToken", token);
    //           MultiPlatform.getInstance().tokenLogin_BigFun(token);
    //         }
    //       }else{
    //         if ("" != data.seDes) {
    //           ExternalFun.getToastLayer().showToast(2, data.seDes);
    //         }
    //         if(data.wMainCmdID == CMD_Hall_Define.MDM_LOGIC_SERVICE){
    //             if(data.wSubCmdID == CMD_Hall_Define.SUB_GET_USEROUNDGAME_RESULT){
    //                 // ExternalFun.getToastLayer().showToast(2, data.seDes);
    //             }else if(data.wSubCmdID == CMD_Hall_Define.SUB_GET_SHARE_REWORD_RESULT){

    //             }else if(data.wSubCmdID == CMD_Hall_Define.SUB_GET_TRANSFERINFORESULT){
                  
    //             }
    //         }
    //       }
       
    // }
}
