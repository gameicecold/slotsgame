import { _decorator, Component, Label} from 'cc';
const { ccclass, property } = _decorator;

// // 提现记录列表项

@ccclass('RecordItem')
export class RecordItem extends Component {
    @property(Label)
    lab_time: Label | null = null;
    @property(Label)
    lab_payId: Label | null = null;
    @property(Label)
    lab_amount: Label | null = null;
    @property(Label)
    lab_Status: Label | null = null;
    start() {}
    initRecord(data:any)
    {
        // time
        // let timelist = data.time.split(" ");
        // this.lab_time.string = timelist[0] + " " + timelist[1];
        this.lab_time.string = data.time;
        // amount No
        let accountNo = ""
        if (typeof data.accountNo == "string")
        {
            let accountNoLen = data.accountNo.length;
            if (accountNoLen < 9)
                accountNo = data.accountNo
            else
                accountNo = data.accountNo.substring(0, 4) + "***" + data.accountNo.substring(accountNoLen, accountNoLen-4);
            
        }
        this.lab_payId.string = accountNo;

        // amount
        this.lab_amount.string = data.amount + "";
        // status
        this.lab_Status.string = data.status + "";
        
    }
}


