const useStepper = ()=>{

const [currentStep, setCurrentStep] = useState(1)

  const handleNextStep = () => {
    setCurrentStep(currentStep + 1)
  }

  const handlePrevStep = () => {
    setCurrentStep(currentStep - 1)
  }

 return {currentStep, handleNextStep, handlePrevStep}
}

export default useStepper