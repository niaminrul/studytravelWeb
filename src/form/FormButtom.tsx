import { Button } from "@/components/ui/button"
import { RotateCcw } from 'lucide-react'

interface Ibuttom{
    isSubmitting : boolean;
    text: string;
    type: 'submit' | 'reset' | 'button';
}

const FormButtom = ({isSubmitting,text,type}:Ibuttom) => {
  return (
    <div>
      <Button className="capitalize" type = {type} disabled={isSubmitting}>
        { isSubmitting ? <> <RotateCcw className="animate-spin"/> <span>please  wait..</span></>   : <p> {text}</p>}
       
    </Button>
    </div>
  )
}

export default FormButtom
