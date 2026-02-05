import { log } from "cc";

/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
export enum API_TYPE{
    API_SHOPCONFIG = 1,
    API_getDoulbeConf = 2,
    API_getViplevel = 3,
    API_getVip7DaysConf = 4,
    API_getVipyDaysState = 5,
    API_get7DaysSignState = 6,
    API_NativePlayerSwitch = 7,
    API_getOldUserSignState = 8,

}
export class WebapiCountdown {
    private static instance: WebapiCountdown;
    //作为全局 安卓调用
    public static getInstance(): WebapiCountdown {
        if (!this.instance) {
            this.instance = new WebapiCountdown();
        }
        return this.instance;
    }

    reset(){
        for(var key in this._timeArr){
            this.clearApiCD(Number(key));
        }
        this._timeArr = {};
        for(var key in this._enable){
            this._enable[key] = true;
        }
    }

    private _timeArr = {};

    public isEnableApi(type:API_TYPE){
        var benable = true;
        if(this._enable[type] == null){
            return true;
        }
        // switch(type){
        //     case API_TYPE.API_SHOPCONFIG:
        //         benable  = this._enable[type];
        //         break;
        // }
        benable  = this._enable[type];
        return benable;
    }
    private _enable = {};
    public setEnable(enable,type:API_TYPE){
        this._enable[type] = enable;
    }

    startApiCD(type:API_TYPE,minute = 5){
        this.clearApiCD(type);
        this.setEnable(false,type);
        this._timeArr[type] = setTimeout(()=>{
            this.setEnable(true,type);
            log("startApiCDtrue");
        },minute*60*1000);
    }

    clearApiCD(type:API_TYPE){
        if(this._timeArr[type] != null){
            clearTimeout(this._timeArr[type]);
        }
        this._timeArr[type] = null;
    }

}
