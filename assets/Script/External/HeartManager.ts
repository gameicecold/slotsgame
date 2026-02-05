
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { log } from "cc";
import { BaseFrame } from "../BaseFrame";
import { CMD_Define } from "../Head/CMD_Define";
import { PublicDefine } from "../Model/PublicDefine";
import SceneManager from "../Model/SceneManager";

export class HeartManager{

    private static instance: HeartManager;
    //作为全局 安卓调用
    public static getInstance(): HeartManager {
        if (!this.instance) {
            this.instance = new HeartManager();
        }
        return this.instance;
    }
    private _timer = null;
    private disTime = 5;
    private maxtime = 3;
    private _numofdisconnect = 0;
    private _bHeartBack = 0;
    private _numofSend = 0;//设置成5s发送一次
    set bHeartBack(num){
        this._bHeartBack = num;
    }
    get bHeartBack(){
        return this._bHeartBack;
    }

    private _pptimer = null;
    private _numsd = 0;
    startPingLogic(){
        this.clearPPTimer();
        this._pptimer = setInterval(()=>{
            // log("efdwsdskjdskl");
            //ping
            if(!this.bHeartBack){
                this._numofdisconnect++;
            }
            this._numofSend++;
            log("ewfdsknl:"+this._numofdisconnect);
            if(this._numofdisconnect >= this.disTime*this.maxtime){
                this.clearNum();
                this.startReconnect();
            }else{
                if(this._numofSend>=this.disTime){
                    this._numofSend = 0;
                    BaseFrame.getInstance().SendData(CMD_Define.MDM_CS_HARET,1);
                    HeartManager.getInstance().bHeartBack = 0;

                    // this._numsd++;
                    // if(this._numsd<=5){
                    //     BaseFrame.getInstance().SendData(CMD_Define.MDM_CS_HARET,1);
                    //     HeartManager.getInstance().bHeartBack = 0;
                    // }
                }
                // this._numsd++;
                // if(this._numsd<=5){
                //     BaseFrame.getInstance().SendData(CMD_Define.MDM_CS_HARET,1);
                //     HeartManager.getInstance().bHeartBack = 0;
                // }
                
                // log("_numofSend:"+this._numofSend);
            }
            
        },1000);
    }
    clearPPTimer(){
        if(this._pptimer){
            clearInterval(this._pptimer);
            this._pptimer = null;
            this._bHeartBack = 1;
        }
    }



    startHeartCheck(){
        this.clearHeartTimer();
        this._timer = setInterval(()=>{
            if(!this.bHeartBack){
                this._numofdisconnect++;
            }
            log("ewfdsknl:"+this._numofdisconnect);
            if(this._numofdisconnect >= this.disTime*this.maxtime){
                this.clearNum();
                this.startReconnect();
            }
        },1000);
    }
    clearHeartTimer(){
        if(this._timer){
            clearInterval(this._timer);
            this._timer = null;
            this.clearNum();
        }
    }
    clearNum(){
        this._numofdisconnect = 0;
        this._numofSend = 0;
    }

    startReconnect(){
        log("[startReconnect]")
        BaseFrame.getInstance().CloseSocket();
        BaseFrame.getInstance().onReconnect(100);
        SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME,0);
    }
}
