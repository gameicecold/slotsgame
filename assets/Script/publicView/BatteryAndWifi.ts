/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Component, Label, _decorator, log ,Node} from "cc";
import { MultiPlatform } from "../External/MultiPlatform";
const {ccclass, property} = _decorator;

@ccclass
export default class NewClass extends Component {

    @property(Label)
    label: Label = null;

    @property(Node)
    batteryNode: Node = null;
    @property(Node)
    WifiNode: Node = null;


    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {
        this.updateWifiAndBattery();
        this.schedule(this.updateWifiAndBattery,15);  
        this.updateBattery();
        this.schedule(this.updateBattery,5);  
    }

    updateBattery(){
        var batteryInfo = MultiPlatform.getInstance().getBatteryInfo();
        var battery_level = -1;
        // if(batteryInfo.status==2){
        //     battery_level = 0
        // }else{
        //     battery_level = batteryInfo.level<50?1:2;
        // }
        battery_level = batteryInfo.level<50?1:2;
        this.setBatteryLevel(battery_level);
        log("battery_level",battery_level);
    }

    updateWifiAndBattery(){
        var wifi_Num = MultiPlatform.getInstance().getWifiInfo();
        var wifi_level = -1;
        if(wifi_Num>70){
            wifi_level = 0;
        }else if(wifi_Num>50){
            wifi_level = 1;
        }else{
            wifi_level = 2;
        }
        this.setWifiLevel(wifi_level);
        log("wifi_level",wifi_level);
    }

    setWifiLevel(level){
        for(var i=0;i<this.WifiNode.children.length;i++){
            var child = this.WifiNode.children[i];
            child.active = level == i;
        }
    }

    setBatteryLevel(level){
        for(var i=0;i<this.batteryNode.children.length;i++){
            var child = this.batteryNode.children[i];
            child.active = level == i;
        }
    }

    // update (dt) {}
}
