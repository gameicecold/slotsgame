// /*目前1s内点击一次的限制*/

import { log } from "cc";

/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// /*目前1s内点击一次的限制*/
// 
export class ButtonClickManager {
    private static _enableClick:boolean = true;
    public static set enableClick(istrue:boolean){
        this._enableClick = istrue;
    };
    public static get enableClick(){
        return this._enableClick;
    }
    private static timerOut = null;
    public static updateTimeLimit(timeLimit:number = 1000){
        if(!this.enableClick){
            log("bunengdianle");
            return;
        }
        this.enableClick = !this.enableClick;
        this.timerOut = setTimeout(function(){
            this.init();
            this.clearTimeOut();
        }.bind(this),timeLimit);
    }

    private static init(){
        this.enableClick = true;

    }
    private static clearTimeOut(){
        if(this.timerOut!=null){
            clearTimeout(this.timerOut);
            this.timerOut = null;
        }
    }
}
