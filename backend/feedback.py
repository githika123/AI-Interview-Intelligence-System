def get_feedback(score, fillers):

    feedback=[]

    if score<70:

        feedback.append(
        "Try speaking more confidently"
        )


    if len(fillers)>0:

        feedback.append(
        "Avoid filler words"
        )


    if score>=90:

        feedback.append(
        "Excellent communication"
        )


    if score>=90 and len(fillers)==0:

        feedback.append(
        "Great fluency and clarity"
        )


    return feedback