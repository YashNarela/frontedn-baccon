import painImage from   "./assets/pain.png"
import skinIntegrityImage from  "./assets/skin_integrity.png";

export  const assessmentData = {
  assessments: [
    // {
    //   name: "Long Mini Nutritional Assessment (MNA)",
    //   version: "",
    //   sections: [
    //     {
    //       name: "Patient Information",
    //       fields: [
    //         {
    //           id: "last_name",
    //           label: "Last name",
    //           type: "text",
    //         },
    //         {
    //           id: "first_name",
    //           label: "First name",
    //           type: "text",
    //         },
    //         {
    //           id: "sex",
    //           label: "Sex",
    //           type: "text",
    //         },
    //         {
    //           id: "age",
    //           label: "Age",
    //           type: "number",
    //         },
    //         {
    //           id: "weight",
    //           label: "Weight, kg",
    //           type: "number",
    //         },
    //         {
    //           id: "height",
    //           label: "Height, cm",
    //           type: "number",
    //         },
    //         {
    //           id: "date",
    //           label: "Date",
    //           type: "date",
    //         },
    //       ],
    //     },
    //     {
    //       name: "Screening",
    //       fields: [
    //         {
    //           id: "food_intake_decline",
    //           label:
    //             "A Has food intake declined over the past 3 months due to loss of appetite, digestive problems, chewing or swallowing difficulties?",
    //           type: "radio",
    //           options: [
    //             "0 = severe decrease in food intake",
    //             "1 = moderate decrease in food intake",
    //             "2 = no decrease in food intake",
    //           ],
    //         },
    //         {
    //           id: "weight_loss",
    //           label: "B Weight loss during the last 3 months",
    //           type: "radio",
    //           options: [
    //             "0 = weight loss greater than 3kg (6.6lbs)",
    //             "1 = does not know",
    //             "2 = weight loss between 1 and 3kg (2.2 and 6.6 lbs)",
    //             "3 = no weight loss",
    //           ],
    //         },
    //         {
    //           id: "mobility",
    //           label: "C Mobility",
    //           type: "radio",
    //           options: [
    //             "0 = bed or chair bound",
    //             "1 = able to get out of bed / chair but does not go out",
    //             "2 = goes out",
    //           ],
    //         },
    //         {
    //           id: "psychological_stress",
    //           label:
    //             "D Has suffered psychological stress or acute disease in the past 3 months?",
    //           type: "radio",
    //           options: ["0 = yes", "2 = no"],
    //         },
    //         {
    //           id: "neuropsychological_problems",
    //           label: "E Neuropsychological problems",
    //           type: "radio",
    //           options: [
    //             "0 = severe dementia or depression",
    //             "1 = mild dementia",
    //             "2 = no psychological problems",
    //           ],
    //         },
    //         {
    //           id: "bmi",
    //           label: "F Body Mass Index (BMI)",
    //           type: "radio",
    //           options: [
    //             "0 = BMI less than 19",
    //             "1 = BMI 19 to less than 21",
    //             "2 = BMI 21 to less than 23",
    //             "3 = BMI 23 or greater",
    //           ],
    //         },
    //         {
    //           id: "screening_score",
    //           label: "Screening score (subtotal max. 14 points)",
    //           type: "number",
    //         },
    //         {
    //           id: "screening_category",
    //           label: "Screening Category",
    //           type: "select",
    //           options: [
    //             "12-14 points: Normal nutritional status",
    //             "8-11 points: At risk of malnutrition",
    //             "0-7 points: Malnourished",
    //           ],
    //         },
    //       ],
    //     },
    //     {
    //       name: "Assessment",
    //       fields: [
    //         {
    //           id: "lives_independently",
    //           label: "G Lives independently (not in nursing home or hospital)",
    //           type: "radio",
    //           options: ["1 = yes", "0 = no"],
    //         },
    //         {
    //           id: "prescription_drugs",
    //           label: "H Takes more than 3 prescription drugs per day",
    //           type: "radio",
    //           options: ["0 = yes", "1 = no"],
    //         },
    //         {
    //           id: "pressure_sores",
    //           label: "I Pressure sores or skin ulcers",
    //           type: "radio",
    //           options: ["0 = yes", "1 = no"],
    //         },
    //         {
    //           id: "full_meals",
    //           label: "J How many full meals does the patient eat daily?",
    //           type: "radio",
    //           options: ["0 = 1 meal", "1 = 2 meals", "2 = 3 meals"],
    //         },
    //         {
    //           id: "protein_intake",
    //           label: "K Selected consumption markers for protein intake",
    //           type: "group",
    //           fields: [
    //             {
    //               id: "dairy_products",
    //               label:
    //                 "At least one serving of dairy products (milk, cheese, yoghurt) per day",
    //               type: "checkbox",
    //             },
    //             {
    //               id: "legumes_eggs",
    //               label: "Two or more servings of legumes or eggs per week",
    //               type: "checkbox",
    //             },
    //             {
    //               id: "meat_fish_poultry",
    //               label: "Meat, fish or poultry every day",
    //               type: "checkbox",
    //             },
    //             {
    //               id: "protein_score",
    //               label: "Protein Intake Score",
    //               type: "select",
    //               options: [
    //                 "0.0 = if 0 or 1 yes",
    //                 "0.5 = if 2 yes",
    //                 "1.0 = if 3 yes",
    //               ],
    //             },
    //           ],
    //         },
    //         {
    //           id: "fruit_vegetables",
    //           label:
    //             "L Consumes two or more servings of fruit or vegetables per day?",
    //           type: "radio",
    //           options: ["0 = no", "1 = yes"],
    //         },
    //         {
    //           id: "fluid_consumption",
    //           label:
    //             "M How much fluid (water, juice, coffee, tea, milk...) is consumed per day?",
    //           type: "radio",
    //           options: [
    //             "0.0 = less than 3 cups",
    //             "0.5 = 3 to 5 cups",
    //             "1.0 = more than 5 cups",
    //           ],
    //         },
    //         {
    //           id: "feeding_mode",
    //           label: "N Mode of feeding",
    //           type: "radio",
    //           options: [
    //             "0 = unable to eat without assistance",
    //             "1 = self-fed with some difficulty",
    //             "2 = self-fed without any problem",
    //           ],
    //         },
    //         {
    //           id: "self_view_nutrition",
    //           label: "O Self view of nutritional status",
    //           type: "radio",
    //           options: [
    //             "0 = views self as being malnourished",
    //             "1 = is uncertain of nutritional state",
    //             "2 = views self as having no nutritional problem",
    //           ],
    //         },
    //         {
    //           id: "health_comparison",
    //           label:
    //             "P In comparison with other people of the same age, how does the patient consider his / her health status?",
    //           type: "radio",
    //           options: [
    //             "0.0 = not as good",
    //             "0.5 = does not know",
    //             "1.0 = as good",
    //             "2.0 = better",
    //           ],
    //         },
    //         {
    //           id: "mid_arm_circumference",
    //           label: "Q Mid-arm circumference (MAC) in cm",
    //           type: "number",
    //         },
    //         {
    //           id: "mac_score",
    //           label: "MAC Score",
    //           type: "select",
    //           options: [
    //             "0.0 = MAC less than 21",
    //             "0.5 = MAC 21 to 22",
    //             "1.0 = MAC greater than 22",
    //           ],
    //         },
    //         {
    //           id: "calf_circumference",
    //           label: "R Calf circumference (CC) in cm",
    //           type: "number",
    //         },
    //         {
    //           id: "cc_score",
    //           label: "CC Score",
    //           type: "select",
    //           options: ["0 = CC less than 31", "1 = CC 31 or greater"],
    //         },
    //         {
    //           id: "assessment_score",
    //           label: "Assessment Score (max. 16 points)",
    //           type: "number",
    //         },
    //         {
    //           id: "total_assessment_score",
    //           label: "Total Assessment (max. 30 points)",
    //           type: "number",
    //         },
    //         {
    //           id: "malnutrition_indicator",
    //           label: "Malnutrition Indicator Score",
    //           type: "select",
    //           options: [
    //             "24 to 30 points - Normal nutritional status",
    //             "17 to 23.5 points - At risk of malnutrition",
    //             "Less than 17 points - Malnourished",
    //           ],
    //         },
    //       ],
    //     },
    //   ],
    // },

    {
      name: "Long Mini Nutritional Assessment (MNA)",
      version: "1.0",
      type: "nutrition",
      headerFields: {
        fields: [
          [
            {
              id: "last_name",
              label: "Last name",
              type: "input",
            },
            {
              id: "first_name",
              label: "First name",
              type: "input",
            },
            {
              id: "sex",
              label: "Sex",
              type: "input",
            },
          ],
          [
            {
              id: "age",
              label: "Age",
              type: "input",
            },
            {
              id: "weight",
              label: "Weight, kg",
              type: "input",
            },
            {
              id: "height",
              label: "Height, cm",
              type: "input",
            },
          ],
          [
            {
              id: "date",
              label: "Date",
              type: "input",
            },
          ],
        ],
      },
      sections: [
        {
          name: "Screening",
          fields: [
            {
              id: "food_intake_decline",
              label:
                "A Has food intake declined over the past 3 months due to loss of appetite, digestive problems, chewing or swallowing difficulties?",
              type: "radio",
              options: [
                "0 = severe decrease in food intake",
                "1 = moderate decrease in food intake",
                "2 = no decrease in food intake",
              ],
            },
            {
              id: "weight_loss",
              label: "B Weight loss during the last 3 months",
              type: "radio",
              options: [
                "0 = weight loss greater than 3kg (6.6lbs)",
                "1 = does not know",
                "2 = weight loss between 1 and 3kg (2.2 and 6.6 lbs)",
                "3 = no weight loss",
              ],
            },
            {
              id: "mobility",
              label: "C Mobility",
              type: "radio",
              options: [
                "0 = bed or chair bound",
                "1 = able to get out of bed / chair but does not go out",
                "2 = goes out",
              ],
            },
            {
              id: "psychological_stress",
              label:
                "D Has suffered psychological stress or acute disease in the past 3 months?",
              type: "radio",
              options: ["0 = yes", "2 = no"],
            },
            {
              id: "neuropsychological_problems",
              label: "E Neuropsychological problems",
              type: "radio",
              options: [
                "0 = severe dementia or depression",
                "1 = mild dementia",
                "2 = no psychological problems",
              ],
            },
            {
              id: "bmi",
              label: "F Body Mass Index (BMI)",
              type: "radio",
              options: [
                "0 = BMI less than 19",
                "1 = BMI 19 to less than 21",
                "2 = BMI 21 to less than 23",
                "3 = BMI 23 or greater",
              ],
            },
            {
              id: "screening_score",
              label: "Screening score (subtotal max. 14 points)",
              type: "input",
            },
            {
              id: "screening_category",
              label: "Screening Category",
              type: "select",
              options: [
                "12-14 points: Normal nutritional status",
                "8-11 points: At risk of malnutrition",
                "0-7 points: Malnourished",
              ],
            },
          ],
        },
        {
          name: "Assessment",
          fields: [
            {
              id: "lives_independently",
              label: "G Lives independently (not in nursing home or hospital)",
              type: "radio",
              options: ["1 = yes", "0 = no"],
            },
            {
              id: "prescription_drugs",
              label: "H Takes more than 3 prescription drugs per day",
              type: "radio",
              options: ["0 = yes", "1 = no"],
            },
            {
              id: "pressure_sores",
              label: "I Pressure sores or skin ulcers",
              type: "radio",
              options: ["0 = yes", "1 = no"],
            },
            {
              id: "full_meals",
              label: "J How many full meals does the patient eat daily?",
              type: "radio",
              options: ["0 = 1 meal", "1 = 2 meals", "2 = 3 meals"],
            },
            {
              id: "protein_intake",
              label: "K Selected consumption markers for protein intake",
              type: "group",
              fields: [
                {
                  id: "dairy_products",
                  label:
                    "At least one serving of dairy products (milk, cheese, yoghurt) per day",
                  type: "checkbox",
                },
                {
                  id: "legumes_eggs",
                  label: "Two or more servings of legumes or eggs per week",
                  type: "checkbox",
                },
                {
                  id: "meat_fish_poultry",
                  label: "Meat, fish or poultry every day",
                  type: "checkbox",
                },
                {
                  id: "protein_score",
                  label: "Protein Intake Score",
                  type: "select",
                  options: [
                    "0.0 = if 0 or 1 yes",
                    "0.5 = if 2 yes",
                    "1.0 = if 3 yes",
                  ],
                },
              ],
            },
            {
              id: "fruit_vegetables",
              label:
                "L Consumes two or more servings of fruit or vegetables per day?",
              type: "radio",
              options: ["0 = no", "1 = yes"],
            },
            {
              id: "fluid_consumption",
              label:
                "M How much fluid (water, juice, coffee, tea, milk...) is consumed per day?",
              type: "radio",
              options: [
                "0.0 = less than 3 cups",
                "0.5 = 3 to 5 cups",
                "1.0 = more than 5 cups",
              ],
            },
            {
              id: "feeding_mode",
              label: "N Mode of feeding",
              type: "radio",
              options: [
                "0 = unable to eat without assistance",
                "1 = self-fed with some difficulty",
                "2 = self-fed without any problem",
              ],
            },
            {
              id: "self_view_nutrition",
              label: "O Self view of nutritional status",
              type: "radio",
              options: [
                "0 = views self as being malnourished",
                "1 = is uncertain of nutritional state",
                "2 = views self as having no nutritional problem",
              ],
            },
            {
              id: "health_comparison",
              label:
                "P In comparison with other people of the same age, how does the patient consider his / her health status?",
              type: "radio",
              options: [
                "0.0 = not as good",
                "0.5 = does not know",
                "1.0 = as good",
                "2.0 = better",
              ],
            },
            {
              id: "mid_arm_circumference",
              label: "Q Mid-arm circumference (MAC) in cm",
              type: "input",
            },
            {
              id: "mac_score",
              label: "MAC Score",
              type: "select",
              options: [
                "0.0 = MAC less than 21",
                "0.5 = MAC 21 to 22",
                "1.0 = MAC greater than 22",
              ],
            },
            {
              id: "calf_circumference",
              label: "R Calf circumference (CC) in cm",
              type: "input",
            },
            {
              id: "cc_score",
              label: "CC Score",
              type: "select",
              options: ["0 = CC less than 31", "1 = CC 31 or greater"],
            },
            {
              id: "assessment_score",
              label: "Assessment Score (max. 16 points)",
              type: "input",
            },
            {
              id: "total_assessment_score",
              label: "Total Assessment (max. 30 points)",
              type: "input",
            },
            {
              id: "malnutrition_indicator",
              label: "Malnutrition Indicator Score",
              type: "select",
              options: [
                "24 to 30 points - Normal nutritional status",
                "17 to 23.5 points - At risk of malnutrition",
                "Less than 17 points - Malnourished",
              ],
            },
          ],
        },
      ],
    },
    {
      name: "Mini Nutritional Assessment (Short Form)",
      type: "mini_nutritional",
      version: "1.0",
      headerFields: {
        fields: [
          [
            {
              id: "last_name",
              label: "Last name",
              type: "input",
            },
            {
              id: "first_name",
              label: "First name",
              type: "input",
            },
            {
              id: "sex",
              label: "Sex",
              type: "input",
            },
          ],
          [
            {
              id: "age",
              label: "Age",
              type: "input",
            },
            {
              id: "weight",
              label: "Weight, kg",
              type: "input",
            },
            {
              id: "height",
              label: "Height, cm",
              type: "input",
            },
          ],
          [
            {
              id: "date",
              label: "Date",
              type: "input",
            },
          ],
        ],
      },
      sections: [
        // {
        //   name: "Client Information",
        //   fields: [
        //     {
        //       id: "client_name",
        //       label: "Client",
        //       type: "text",
        //     },
        //     {
        //       id: "effective_date",
        //       label: "Effective Date",
        //       type: "date",
        //     },
        //     {
        //       id: "location",
        //       label: "Location",
        //       type: "text",
        //     },
        //     {
        //       id: "initial_admission",
        //       label: "Initial Admission",
        //       type: "date",
        //     },
        //     {
        //       id: "admission",
        //       label: "Admission",
        //       type: "date",
        //     },
        //     {
        //       id: "date_of_birth",
        //       label: "Date of Birth",
        //       type: "date",
        //     },
        //     {
        //       id: "physician",
        //       label: "Physician",
        //       type: "text",
        //     },
        //   ],
        // },
        {
          name: "Client History",
          fields: [
            {
              id: "first_name",
              label: "First Name",
              type: "text",
            },
            {
              id: "middle_name",
              label: "Middle Name",
              type: "text",
            },
            {
              id: "last_name",
              label: "Last Name",
              type: "text",
            },
            {
              id: "weight",
              label: "Most Recent Weight",
              type: "number",
            },
            {
              id: "weight_scale",
              label: "Scale",
              type: "text",
            },
            {
              id: "height",
              label: "Most Recent Height",
              type: "number",
            },
            {
              id: "height_method",
              label: "Method",
              type: "text",
            },
            {
              id: "age",
              label: "Age",
              type: "number",
            },
          ],
        },
        {
          name: "Screening",
          fields: [
            {
              id: "food_intake_decline",
              label:
                "a. Has food intake declined over the past 3 months due to loss of appetite, digestive problems, chewing or swallowing difficulties?",
              type: "radio",
              options: [
                "0. severe decrease in food intake",
                "1. moderate decrease in food intake",
                "2. no decrease in food intake",
              ],
            },
            {
              id: "weight_loss",
              label: "b. Weight loss during the last 3 months",
              type: "radio",
              options: [
                "0. weight loss greater than 3 kg (6.6 lbs)",
                "1. does not know",
                "2. weight loss between 1 and 3 kg (2.2 and 6.6 lbs)",
                "3. no weight loss",
              ],
            },
            {
              id: "mobility",
              label: "c. Mobility",
              type: "radio",
              options: [
                "0. bed or chair bound",
                "1. able to get out of bed / chair but does not go out",
                "2. goes out",
              ],
            },
            {
              id: "psychological_stress",
              label:
                "d. Has suffered psychological stress or acute disease in the past 3 months",
              type: "radio",
              options: ["0. Yes", "2. No"],
            },
            {
              id: "neuropsychological_problems",
              label: "e. Neuropsychological problem",
              type: "radio",
              options: [
                "0. severe dementia or depression",
                "1. mild dementia",
                "2. no psychological problems",
              ],
            },
            {
              id: "bmi",
              label: "f. Body Mass Index (BMI)",
              type: "radio",
              options: [
                "0. BMI less than 19",
                "1. BMI 19 to less than 21",
                "2. BMI 21 to less than 23",
                "3. BMI 23 or greater",
              ],
            },
          ],
        },
        {
          name: "Scoring",
          fields: [
            {
              id: "score",
              label: "Score",
              type: "number",
            },
            {
              id: "category",
              label: "Category",
              type: "text",
            },
          ],
        },
        {
          name: "Signature",
          fields: [
            {
              id: "signature",
              label: "Signature",
              type: "signature",
            },
            {
              id: "date",
              label: "Date",
              type: "date",
            },
          ],
        },
      ],
    },

    {
      name: "Admission Assessment",
      version: "2.0",
      type: "admission",
      // headerFields: [
      //   // Add this section
      //   // {
      //   //   id: "client",
      //   //   label: "Client:",
      //   //   value: "assignment.patient.user.username", // Path to the data
      //   // },
      //   // {
      //   //   id: "effective_date",
      //   //   label: "Effective Date:",
      //   //   value: "new Date().toLocaleDateString()", // Dynamic value
      //   // },
      //   // {
      //   //   id: "location",
      //   //   label: "Location:",
      //   //   type: "text", // This will be an input field
      //   // },
      //   // {
      //   //   id: "initial_admission",
      //   //   label: "Initial Admission:",
      //   //   type: "text",
      //   // },
      //   // {
      //   //   id: "admission",
      //   //   label: "Admission:",
      //   //   type: "text",
      //   // },
      //   // {
      //   //   id: "date_of_birth",
      //   //   label: "Date of Birth:",
      //   //   value: "assignment.patient.dateOfBirth",
      //   // },
      //   // {
      //   //   id: "physician",
      //   //   label: "Physician:",
      //   //   type: "text",
      //   // },
      //   // {
      //   //   id: "facility",
      //   //   label: "Facility:",
      //   //   type: "text",
      //   // },
      //  [
      //       { id: "client", label: "Client:", value: "dynamic", path: "patient.user.username" },
      //       { id: "effective_date", label: "Effective Date:", value: "dynamic", type: "current_date" },
      //       { id: "location", label: "Location:", type: "input" }
      //     ],
      //     // Second row - 3 columns
      //     [
      //       { id: "initial_admission", label: "Initial Admission:", type: "input" },
      //       { id: "admission", label: "Admission:", type: "input" },
      //       { id: "date_of_birth", label: "Date of Birth:", value: "dynamic", path: "patient.dateOfBirth" }
      //     ],
      //     // Third row - 2 columns
      //     [
      //       { id: "physician", label: "Physician:", type: "input" },
      //       { id: "facility", label: "Facility:", type: "input" }
      //     ]
      //   ]

      // ],

      headerFields: {
        fields: [
          // First row - 3 columns
          [
            {
              id: "client",
              label: "Client:",
              value: "dynamic",
              path: "patient.firstName",
              type:"input"
            },
            {
              id: "effective_date",
              label: "Effective Date:",
              value: "dynamic",
              type: "current_date",
            },
            { id: "location", label: "Location:", type: "input" },
          ],
          // Second row - 3 columns
          [
            {
              id: "initial_admission",
              label: "Initial Admission:",
              type: "input",
            },
            { id: "admission", label: "Admission:", type: "input" },
            {
              id: "date_of_birth",
              label: "Date of Birth:",
              value: "dynamic",
              path: "patient.dateOfBirth",
            },
          ],
          // Third row - 2 columns
          [
            { id: "physician", label: "Physician:", type: "input" },
            { id: "facility", label: "Facility:", type: "input" },
          ],
        ],
      },
      sections: [
        {
          name: "Admission Details",
          fields: [
            {
              id: "living_situation",
              label: "B. Where is the participant living?",
              type: "radio",
              options: [
                "2. Home in Community",
                "3. Nursing Home",
                "4. Emergency Room",
                "5. Assisted Living",
                "6. Other",
              ],
            },
            {
              id: "previous_hospitalizations",
              label: "C. Previous hospitalizations and what was it for?",
              type: "textarea",
            },
          ],
        },
        {
          name: "ADLs",
          fields: [
            {
              id: "dressing",
              label: "B. Dressing",
              type: "radio",
              options: [
                "1. Independent",
                "2. Supervision",
                "3. 1 assist",
                "4. 2 assist",
                "5. Dependent",
              ],
            },
            {
              id: "toileting",
              label: "D. Toileting",
              type: "radio",
              options: [
                "1. Independent",
                "2. Supervision",
                "3. 1 assist",
                "4. 2 assist",
                "5. Dependent",
              ],
            },
            {
              id: "personal_hygiene",
              label: "E. Personal hygiene",
              type: "radio",
              options: [
                "1. Independent",
                "2. Supervision",
                "3. 1 assist",
                "4. 2 assist",
                "5. Dependent",
              ],
            },
            {
              id: "bathing",
              label: "F. Bathing",
              type: "radio",
              options: [
                "1. Independent",
                "2. Supervision",
                "3. 1 assist",
                "4. 2 assist",
                "5. Dependent",
              ],
            },
            {
              id: "adls_comments",
              label: "G. Comments",
              type: "textarea",
            },
          ],
        },
        {
          name: "Skin Integrity",
          image: skinIntegrityImage,
          fields: [
            {
              id: "skin_color",
              label: "A. Color",
              type: "radio",
              options: [
                "1. Normal",
                "2. Pale",
                "3. Cyanotic",
                "4. Jaundiced",
                "5. Dusky",
              ],
            },
            {
              id: "skin_concerns",
              label: "B. Skin Concerns",
              type: "checkbox",
              options: [],
            },
            {
              id: "skin_assessment",
              label: "C. Skin Assessment",
              type: "table",
              columns: ["Site", "Type", "Length", "Width", "Depth", "Stage"],
              rows: 8,
            },
          ],
        },
        {
          name: "Oral Assessment",
          fields: [
            {
              id: "own_teeth",
              label: "A. Own teeth",
              type: "radio",
              options: ["1. Yes", "2. No"],
            },
            {
              id: "dental_issues",
              label: "B. Broken, loose or curious teeth",
              type: "checkbox",
            },
            {
              id: "missing_teeth",
              label: "C. Missing teeth or edentulous",
              type: "checkbox",
            },
            {
              id: "dentures",
              label: "D. Dentures",
              type: "checkbox",
              options: [
                "1. Upper partial",
                "2. Lower partial",
                "3. Full upper",
                "4. Full lower",
                "5. Upper & lower full",
                "6. Has denture, but does not wear them",
              ],
            },
            {
              id: "dentures_fit",
              label: "E. Dentures fit?",
              type: "radio",
              options: ["1. Yes", "2. No"],
            },
            {
              id: "chewing_problem",
              label: "F. Chewing problem",
              type: "radio",
              options: ["1. Yes", "2. No"],
            },
            {
              id: "swallowing_problem",
              label: "G. Swallowing problem",
              type: "radio",
              options: ["1. Yes", "2. No"],
            },
            {
              id: "oral_comments",
              label: "H. Comments",
              type: "textarea",
            },
          ],
        },
        {
          name: "Neurological",
          fields: [
            {
              id: "orientation_person",
              label: "A. Person",
              type: "checkbox",
            },
            {
              id: "orientation_place",
              label: "B. Place",
              type: "checkbox",
            },
            {
              id: "orientation_time",
              label: "C. Time",
              type: "checkbox",
            },
            {
              id: "short_term_memory",
              label: "D. Short term memory intact",
              type: "checkbox",
            },
            {
              id: "long_term_memory",
              label: "E. Long term memory intact",
              type: "checkbox",
            },
            {
              id: "sleep_falling",
              label: "F. Difficulty falling asleep",
              type: "checkbox",
            },
            {
              id: "sleep_staying",
              label: "G. Difficulty staying asleep",
              type: "checkbox",
            },
            {
              id: "prior_sleep_pattern",
              label: "H. Prior sleep pattern",
              type: "checkbox",
            },
            {
              id: "neuro_comments",
              label: "I. Comments",
              type: "textarea",
            },
          ],
        },
        {
          name: "Mood & Behavior",
          fields: [
            {
              id: "mood_behavior",
              label: "Mood & Behavior",
              type: "checkbox",
              options: [
                "a. Pleasant, cheerful",
                "b. Unpleasant, irritable",
                "c. Change in sleep",
                "d. Sad or distressed",
                "e. Crying, tearful",
                "f. Negative comments",
                "g. Fearful",
                "h. Restless",
                "i. Aggressive",
                "j. Verbally/physically abusive",
                "k. Resistant to care",
                "l. Wandering",
              ],
            },
            {
              id: "mood_comments",
              label: "M. Comments",
              type: "textarea",
            },
          ],
        },
        {
          name: "Respiratory",
          fields: [
            {
              id: "cough",
              label: "A. Cough",
              type: "radio",
              options: [
                "1. None",
                "2. Dry",
                "3. Occasional",
                "4. Night coughing",
              ],
            },
            {
              id: "respiratory_symptoms",
              label: "Indicate all that apply:",
              type: "checkbox",
              options: [
                "B. Nasal flaring",
                "C. Pursed lips",
                "D. Use of accessory muscles",
                "E. SOB lying",
                "F. SOB with exertion",
              ],
            },
            {
              id: "oxygen_use",
              label: "H. Oxygen Use/ BIPAP/ CPAP",
              type: "radio",
              options: ["1. Yes", "2. No"],
            },
            {
              id: "respiratory_rate",
              label: "I. Rate",
              type: "text",
            },
            {
              id: "oxygen_via",
              label: "J. Via",
              type: "radio",
              options: ["1. Mask", "2. Nasal Cannula"],
            },
            {
              id: "respiratory_treatment",
              label: "K. Respiratory Treatment",
              type: "radio",
              options: ["1. Yes", "2. No"],
            },
            {
              id: "treatment_specify",
              label: "L. Specify",
              type: "text",
            },
            {
              id: "respiratory_comments",
              label: "G. Comments",
              type: "textarea",
            },
          ],
        },
        {
          name: "Cardiovascular",
          fields: [
            {
              id: "pacemaker_type",
              label: "A. Type",
              type: "text",
            },
            {
              id: "pacemaker_checked",
              label: "B. Last Checked",
              type: "date",
            },
            {
              id: "pacemaker_info",
              label: "C. Additional Information",
              type: "textarea",
            },
            {
              id: "edema",
              label: "D. Edema",
              type: "radio",
              options: ["1. Yes", "2. No"],
            },
            {
              id: "edema_location",
              label: "E. Specify location/pitting etc",
              type: "text",
            },
          ],
        },
        {
          name: "Vitals",
          fields: [
            {
              id: "blood_pressure",
              label: "b. Most Recent Blood Pressure",
              type: "group",
              fields: [
                {
                  id: "bp_value",
                  label: "Blood Pressure",
                  type: "text",
                },
                {
                  id: "bp_date",
                  label: "Date",
                  type: "date",
                },
                {
                  id: "bp_position",
                  label: "Position",
                  type: "text",
                },
              ],
            },
            {
              id: "temperature",
              label: "c. Most Recent Temperature",
              type: "group",
              fields: [
                {
                  id: "temp_value",
                  label: "Temperature",
                  type: "text",
                },
                {
                  id: "temp_date",
                  label: "Date",
                  type: "date",
                },
                {
                  id: "temp_route",
                  label: "Route",
                  type: "text",
                },
              ],
            },
            {
              id: "pulse",
              label: "d. Most Recent Pulse",
              type: "group",
              fields: [
                {
                  id: "pulse_value",
                  label: "Pulse",
                  type: "text",
                },
                {
                  id: "pulse_date",
                  label: "Date",
                  type: "date",
                },
                {
                  id: "pulse_type",
                  label: "Pulse Type",
                  type: "text",
                },
              ],
            },
            {
              id: "respiration",
              label: "e. Most Recent Respiration",
              type: "group",
              fields: [
                {
                  id: "respiration_value",
                  label: "Respiration",
                  type: "text",
                },
                {
                  id: "respiration_date",
                  label: "Date",
                  type: "date",
                },
              ],
            },
            {
              id: "oxygen_saturation",
              label: "f. Most Recent O2 sats",
              type: "group",
              fields: [
                {
                  id: "o2_value",
                  label: "O2 sats",
                  type: "text",
                },
                {
                  id: "o2_date",
                  label: "Date",
                  type: "date",
                },
                {
                  id: "o2_method",
                  label: "Method",
                  type: "text",
                },
              ],
            },
          ],
        },
        {
          name: "Bowel & Bladder",
          fields: [
            {
              id: "bowel_continence",
              label: "A. Continence/incontinence",
              type: "radio",
              options: [
                "1. Continent",
                "2. Always Incontinent",
                "3. Frequently Incontinent",
                "4. Incontinent at Night Only",
              ],
            },
            {
              id: "laxatives",
              label: "A1. Use of laxatives or stool softeners",
              type: "radio",
              options: ["1. Yes", "2. No"],
            },
            {
              id: "bladder_continence",
              label: "B. Continence/incontinence",
              type: "radio",
              options: [
                "1. Continent",
                "2. Always Incontinent",
                "3. Frequently Incontinent",
                "4. Incontinent at Night Only",
              ],
            },
            {
              id: "catheter_use",
              label: "C. Catheter Use",
              type: "radio",
              options: ["1. Yes", "2. No"],
            },
            {
              id: "catheter_type",
              label: "C1. Type/Size",
              type: "text",
            },
            {
              id: "incontinent_products",
              label: "D. Incontinent Products",
              type: "checkbox",
              options: [
                "1. Brief",
                "2. Pull-up Brief",
                "3. Liner",
                "4. Other",
                "5. None",
              ],
            },
            {
              id: "bowel_abnormals",
              label: "Indicate any abnormals",
              type: "checkbox",
              options: [
                "E1. Diarrhea",
                "E2. Constipation",
                "E3. Recurrent UTIs",
                "E4. Burning or pain with urination",
                "E5. Difficulty initiating flow",
                "E6. Urgency",
              ],
            },
            {
              id: "bowel_comments",
              label: "E7. Comments",
              type: "textarea",
            },
          ],
        },
        {
          name: "Pain Assessment",
          fields: [
            {
              id: "pain_scale",
              label:
                "a. Have the resident rate his/her pain on scale of 0-10 (0= no pain, 10= worst pain)",
              type: "radio",
              options: [
                "a. 0",
                "b. 1",
                "c. 2",
                "d. 3",
                "e. 4",
                "f. 5",
                "g. 6",
                "h. 7",
                "i. 8",
                "j. 9",
                "k. 10",
              ],
            },
            {
              id: "pain_management",
              label: "b. Describe pain management and impact on daily life",
              type: "textarea",
            },

            {
              id: "pain_location_visual",
              label: "C. Pain Location Visual Documentation",
              image: painImage,

              description:
                "Please refer to the body diagram below and upload photos of painful areas",
            },
            {
              id: "pain_location",
              label: "C. Location of Pain",
              type: "table",
              columns: ["Site", "Description"],
              rows: 5,
            },
          ],
        },
        {
          name: "Mobility",
          fields: [
            {
              id: "fall_history",
              label:
                "8. Have you fallen in the past 12 months? Describe cause and any injury",
              type: "textarea",
            },
          ],
        },
        {
          name: "Sensory",
          fields: [
            {
              id: "vision_ability",
              label: "a. Ability to see in adequate light (with appliance)",
              type: "radio",
              options: ["1. Yes", "2. No"],
            },
            {
              id: "vision_aids",
              label: "Vision Aids",
              type: "checkbox",
              options: ["b. Glasses", "d. Contact lenses"],
            },
            {
              id: "hearing_ability",
              label: "e. Ability to hear (with device)",
              type: "radio",
              options: ["1. Yes", "2. No"],
            },
            {
              id: "hearing_aids",
              label: "f. Use of Hearing aide",
              type: "checkbox",
              options: ["1. Left", "2. Right", "3. Both", "4. Neither"],
            },
          ],
        },
        {
          name: "Medications & Treatments",
          fields: [
            {
              id: "medication_concerns",
              label: "A. Medication Concerns",
              type: "textarea",
            },
            {
              id: "condition_monitoring",
              label: "B. How do you monitor your medical conditions?",
              type: "textarea",
            },
            {
              id: "healthcare_coordination",
              label: "C. Who coordinates your health care?",
              type: "textarea",
            },
            {
              id: "medication_obtaining",
              label: "D. How do you obtain your medications and treatments?",
              type: "textarea",
            },
            {
              id: "medication_administration",
              label: "E. How do you administer your medications?",
              type: "checkbox",
              options: [
                "a. Take from the bottle daily",
                "b. I preset my pill box",
                "c. Someone sets up my pill box",
                "d. Someone gives me my pills daily",
              ],
            },
            {
              id: "medication_comments",
              label: "F. Comments",
              type: "textarea",
            },
          ],
        },
        // {
        //   name: "Social and Support System",
        //   fields: [
        //     {
        //       id: "support_system",
        //       label:
        //         "1. Availability of family, friends, or other caregivers. Community resources and services. Financial situation and insurance coverage.",
        //       type: "textarea",
        //     },
        //   ],
        // },

        {
          name: "Social and Support System",
          fields: [
            {
              id: "support_system",
              label:
                "1. Availability of family, friends, or other caregivers. Community resources and services. Financial situation and insurance coverage.",
              type: "textarea",
            },
            {
              id: "social_signature",
              label: "Signature",
              type: "signature",
            },
            {
              id: "social_signature_date",
              label: "Date",
              type: "input",
            },
          ],
        },
      ],
    },
    {
      name: "Concierge Service- Home Safety Assessment",
      version: "1.0",
      type: "home_safety",

      headerFields: {
        fields: [
          // First row - 3 columns
          [
            {
              id: "client",
              label: "Client:",
              value: "dynamic",
              path: "patient.user.username",
            },
            {
              id: "effective_date",
              label: "Effective Date:",
              value: "dynamic",
              type: "input",
            },
            { id: "location", label: "Location:", type: "input" },
          ],
          // Second row - 3 columns
          [
            {
              id: "initial_admission",
              label: "Initial Admission:",
              type: "input",
            },
            { id: "admission", label: "Admission:", type: "input" },
            {
              id: "date_of_birth",
              label: "Date of Birth:",
              // value: "dynamic",
              value: "input",
              type: "input",
              // path: "patient.dateOfBirth",
            },
          ],
          // Third row - 2 columns
          [
            { id: "physician", label: "Physician:", type: "input" },
            { id: "facility", label: "Facility:", type: "input" },
          ],
        ],
      },

      sections: [
        {
          name: "Bathroom",
          fields: [
            {
              id: "bathroom_wheelchair_accessible",
              label:
                "a. Is the bathroom accessible for a wheelchair or walker?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_toilet_paper",
              label: "b. Can patient reach the toilet paper?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_transfer_space",
              label: "c. Is the room for transfers?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_toileting_safety",
              label: "d. Is the patient safe with toileting?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_toilet_transfer",
              label: "e. Can patient transfer safely to toilet?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_tub_transfer",
              label: "f. Can patient transfer safely to tub/shower?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_tub_faucets",
              label: "g. Can patient reach faucets for the tub/shower?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_sink_faucets",
              label: "h. Can patient reach faucets for sink?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_soap_access",
              label: "i. Can patient access soap dish or dispenser?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_exposed_pipes",
              label: "j. Are the pipes under the sink exposed?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_sink_temp_control",
              label: "k. Can patient control water temperature for the sink?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_shower_temp_control",
              label:
                "l. Can patient control water temperature for the shower/tub?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_medicine_cabinet",
              label: "m. Can patient access the medicine cabinet?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_hamper_access",
              label: "n. Can patient access the clothes hamper?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_wastebasket_access",
              label: "o. Can patient access the wastebasket?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bathroom_current_equipment",
              label: "p. Indicate current equipment?",
              type: "checkbox",
              options: [
                "1. Tub seat",
                "2. Transfer bench",
                "3. Hand held shower",
                "4. Grab bars-toilet",
                "5. Grab bars-tub",
                "6. Non-skid surface",
                "7. Shower curtain",
                "8. Shower doors",
              ],
            },
            {
              id: "bathroom_recommended_equipment",
              label: "q. Indicate recommended equipment?",
              type: "checkbox",
              options: [
                "1. Tub seat",
                "2. Transfer bench",
                "3. Hand held shower",
                "4. Grab bars-toilet",
                "5. Grab bars-tub",
                "6. Non-skid surface",
                "7. Shower curtain",
                "8. Shower doors",
              ],
            },
            {
              id: "kitchen_comments",
              label: "r. Comments",
              type: "textarea",
            },
          ],
        },
        {
          name: "Safety and Communication",
          fields: [
            {
              id: "phone_access",
              label: "a. Can patient access telephones?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "cordless_phone",
              label: "b. Cordless telephone available?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "phone_dialing",
              label:
                "c. Can the patient dial the telephone? (911 or other emergency numbers)",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "emergency_communication",
              label: "d. Can the patient communicate an emergency?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "functional_needs_communication",
              label: "e. Can the patient make functional needs known?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "emergency_alarms_hearing",
              label:
                "f. Can the patient hear emergency alarms? (smoke detector, fire alarm, etc.)",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "doorbell_phone_hearing",
              label: "g. Can the patient hear the doorbell and phone?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "hearing_without_aids",
              label:
                "h. Without hearing aides, can the patient hear alarms, doorbell and phone?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "reading_writing",
              label: "i. Functional reading and writing?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "pets_interference",
              label:
                "j. Are there any pets that could interfere with the patient's mobility?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "self_medication",
              label: "k. Can patient self medicate?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "safety_comments",
              label: "l. Comments",
              type: "textarea",
            },
          ],
        },
        {
          name: "Den/Family or Living Room",
          fields: [
            {
              id: "lighting_access",
              label:
                "a. Can the patient access lighting? (switches, lamps, etc.)",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "room_access",
              label: "b. Can the patient access the room?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "furniture_transfer",
              label: "c. Is furniture accessible for transfer?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "window_access",
              label: "d. Are windows accessible for the patient?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "tv_access",
              label: "e. Can the patient access the television?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "radio_access",
              label: "f. Can the patient access the radio?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "computer_access",
              label: "g. Can the patient access the computer?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "living_room_comments",
              label: "h. Comments",
              type: "textarea",
            },
          ],
        },
        {
          name: "Homemaking Needs",
          fields: [
            {
              id: "laundry_help",
              label: "a. Does the patient need help with laundry?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "shopping_help",
              label: "b. Does the patient need help with shopping?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "cleaning_help",
              label: "c. Does the patient need help with house cleaning?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "meal_prep_help",
              label: "d. Does the patient need help with meal preparation?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "financial_help",
              label:
                "e. Does the patient need help with financial management? (bill paying)",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "childcare_help",
              label:
                "f. Does the patient need help with childcare or other dependents?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "homemaking_comments",
              label: "g. Comments",
              type: "textarea",
            },
          ],
        },
        {
          name: "Hallways/Corridors",
          fields: [
            {
              id: "hallway_maneuver",
              label: "a. Can the patient maneuver the hallway/corridor?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "room_entry",
              label: "b. Can the patient enter rooms from the hallway?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "floor_safety",
              label:
                "c. Is the floor surface safe? (Loose rugs, highly waxed floors, electrical cords, etc.)",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "hallway_comments",
              label: "d. Comments",
              type: "textarea",
            },
          ],
        },
        {
          name: "Sleeping Area-Bedroom",
          fields: [
            {
              id: "bed_type",
              label: "a. Bed Type?",
              type: "radio",
              options: [
                "1. Twin",
                "2. Full",
                "3. Queen",
                "4. King",
                "5. Hospital bed",
              ],
            },
            {
              id: "bed_transfer_in",
              label: "b. Can the patient transfer into bed?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bed_transfer_out",
              label: "c. Can the patient transfer out of bed?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bed_positioning",
              label: "d. Can the patient position self in bed?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "assistance_needed",
              label: "d1. How much assistance is needed?",
              type: "textarea",
            },
            {
              id: "bedroom_wheelchair_accessible",
              label:
                "e. Is the sleeping area accessible for a wheelchair or walker?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "closet_access",
              label: "f. Can the patient access the closet?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bureau_access",
              label: "g. Can the patient access the bureau?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "night_table_access",
              label: "h. Can the patient access the night table?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "phone_management",
              label: "i. Can the patient manage the phone?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "bedroom_comments",
              label: "j. Comments",
              type: "textarea",
            },
          ],
        },
        // {
        //   name: "Dining Area-Kitchen",
        //   fields: [
        //     {
        //       id: "kitchen_wheelchair_accessible",
        //       label:
        //         "a. Is kitchen/dining area accessible for a wheelchair or walker?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "table_access",
        //       label: "b. Can the patient access table?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "cabinet_access",
        //       label: "c. Can the patient access cabinets safely?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "sink_access",
        //       label: "d. Can the patient reach and use the sink safely?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "stove_access",
        //       label: "e. Can the patient reach and use the stove safely?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "refrigerator_access",
        //       label:
        //         "f. Can the patient reach and use the refrigerator safely?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "otherfood_access",
        //       label:
        //         "g. Can the patient carry drinks or food to the table or other areas?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "microwaveacces_access",
        //       label: "h. Is the microwave accessible?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "microwave_access",
        //       label: "j. Can the patient reach and use the microwave safely?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "dishwasher_access",
        //       label: "i. Can the patient reach and use the dishwasher safely?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "kitchen_comments",
        //       label: "i. Comments",
        //       type: "textarea",
        //     },
        //   ],
        // },
        {
          name: "Dining Area-Kitchen",
          fields: [
            {
              id: "kitchen_wheelchair_accessible",
              label:
                "a. Is kitchen/dining area accessible for a wheelchair or walker?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "table_access",
              label: "b. Can the patient access table?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "cabinet_access",
              label: "c. Can the patient access cabinets safely?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "sink_access",
              label: "d. Can the patient reach and use the sink safely?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "stove_access",
              label: "e. Can the patient reach and use the stove safely?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "refrigerator_access",
              label:
                "f. Can the patient reach and use the refrigerator safely?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "otherfood_access",
              label:
                "g. Can the patient carry drinks or food to the table or other areas?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "microwaveacces_access",
              label: "h. Is the microwave accessible?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "dishwasher_access",
              label: "i. Can the patient reach and use the dishwasher safely?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "microwave_access",
              label: "j. Can the patient reach and use the microwave safely?",
              type: "radio",
              options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
            },
            {
              id: "kitchen_comments",
              label: "Comments",
              type: "textarea",
            },
          ],
        },

        // {
        //   name: "Exits/Entrances",
        //   fields: [
        //     {
        //       id: "exit_entrance_access",
        //       label: "a. Can the patient access exits/entrances?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "door_management",
        //       label: "b. Can the patient manage the doors?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "lock_management",
        //       label: "c. Can the patient manage the locks?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "ramp_availability",
        //       label: "d. Is a ramp available?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "ramp_use",
        //       label: "e. Can the patient use the ramp?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "stairs_availability",
        //       label: "f. Are there stairs?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "stairs_management",
        //       label: "g. Can the patient manage the stairs?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "stairs_railings",
        //       label: "h. Are there railings?",
        //       type: "radio",
        //       options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
        //     },
        //     {
        //       id: "exit_comments",
        //       label: "i. Comments",
        //       type: "textarea",
        //     },
        //   ],
        // },
      ],
    },
    {
      name: "Home Health Aide Care Plan",
      version: "1.0",
      sections: [
        {
          name: "Patient Information",
          fields: [
            {
              id: "patient_name",
              label: "Patient Name",
              type: "text",
            },
            {
              id: "date_of_birth",
              label: "Date of Birth",
              type: "date",
            },
            {
              id: "sex",
              label: "Sex",
              type: "radio",
              options: ["Male", "Female"],
            },
            {
              id: "address",
              label: "Address",
              type: "text",
            },
            {
              id: "phone",
              label: "Phone",
              type: "text",
            },
            {
              id: "physician",
              label: "Physician",
              type: "text",
            },
            {
              id: "start_of_care_date",
              label: "Start of Care Date",
              type: "date",
            },
            {
              id: "diagnosis",
              label: "Diagnosis",
              type: "textarea",
            },
            {
              id: "allergies",
              label: "Allergies",
              type: "textarea",
            },
            {
              id: "emergency_contact",
              label: "Emergency Contact",
              type: "text",
            },
            {
              id: "emergency_phone",
              label: "Emergency Phone",
              type: "text",
            },
            {
              id: "relationship",
              label: "Relationship",
              type: "text",
            },
          ],
        },
        {
          name: "Orders",
          fields: [
            {
              id: "frequency",
              label: "Frequency",
              type: "text",
            },
            {
              id: "visit_time",
              label: "Visit Time",
              type: "text",
            },
            {
              id: "services",
              label: "Services",
              type: "checkbox",
              options: [
                "Bathing",
                "Shampoo",
                "Oral Hygiene",
                "Skin Care",
                "Nail Care",
                "Shave",
                "Dressing",
                "Transfer",
                "Ambulation",
                "Exercise",
                "Toileting",
                "Bedpan/Urinal",
                "Incontinent Care",
                "Meals",
                "Feeding",
                "Housekeeping",
                "Laundry",
                "Shopping",
                "Other",
              ],
            },
            {
              id: "other_services",
              label: "Other",
              type: "text",
            },
            {
              id: "equipment",
              label: "Equipment",
              type: "checkbox",
              options: [
                "Walker",
                "Cane",
                "Wheelchair",
                "Commode",
                "Hospital Bed",
                "Hoyer Lift",
                "Other",
              ],
            },
            {
              id: "other_equipment",
              label: "Other",
              type: "text",
            },
          ],
        },
        {
          name: "Care Plan",
          fields: [
            {
              id: "care_plan",
              label: "Care Plan",
              type: "table",
              columns: ["Problem", "Goal", "Approach"],
              rows: 10,
            },
          ],
        },
        {
          name: "Aide Instructions",
          fields: [
            {
              id: "aide_instructions",
              label: "Aide Instructions",
              type: "textarea",
            },
          ],
        },
      ],
    },
    {
      name: "Nursing Assessment",
      version: "1.0",
      sections: [
        {
          name: "Patient Information",
          fields: [
            {
              id: "patient_name",
              label: "Patient Name",
              type: "text",
            },
            {
              id: "date_of_birth",
              label: "Date of Birth",
              type: "date",
            },
            {
              id: "sex",
              label: "Sex",
              type: "radio",
              options: ["Male", "Female"],
            },
            {
              id: "address",
              label: "Address",
              type: "text",
            },
            {
              id: "phone",
              label: "Phone",
              type: "text",
            },
            {
              id: "physician",
              label: "Physician",
              type: "text",
            },
            {
              id: "start_of_care_date",
              label: "Start of Care Date",
              type: "date",
            },
            {
              id: "diagnosis",
              label: "Diagnosis",
              type: "textarea",
            },
            {
              id: "allergies",
              label: "Allergies",
              type: "textarea",
            },
            {
              id: "emergency_contact",
              label: "Emergency Contact",
              type: "text",
            },
            {
              id: "emergency_phone",
              label: "Emergency Phone",
              type: "text",
            },
            {
              id: "relationship",
              label: "Relationship",
              type: "text",
            },
          ],
        },
        {
          name: "Assessment",
          fields: [
            {
              id: "vital_signs",
              label: "Vital Signs",
              type: "group",
              fields: [
                {
                  id: "blood_pressure",
                  label: "Blood Pressure",
                  type: "text",
                },
                {
                  id: "pulse",
                  label: "Pulse",
                  type: "text",
                },
                {
                  id: "respiration",
                  label: "Respiration",
                  type: "text",
                },
                {
                  id: "temperature",
                  label: "Temperature",
                  type: "text",
                },
              ],
            },
            {
              id: "pain_assessment",
              label: "Pain Assessment",
              type: "textarea",
            },
            {
              id: "skin_assessment",
              label: "Skin Assessment",
              type: "textarea",
            },
            {
              id: "neurological_assessment",
              label: "Neurological Assessment",
              type: "textarea",
            },
            {
              id: "respiratory_assessment",
              label: "Respiratory Assessment",
              type: "textarea",
            },
            {
              id: "cardiac_assessment",
              label: "Cardiac Assessment",
              type: "textarea",
            },
            {
              id: "gastrointestinal_assessment",
              label: "Gastrointestinal Assessment",
              type: "textarea",
            },
            {
              id: "genitourinary_assessment",
              label: "Genitourinary Assessment",
              type: "textarea",
            },
            {
              id: "musculoskeletal_assessment",
              label: "Musculoskeletal Assessment",
              type: "textarea",
            },
            {
              id: "psychosocial_assessment",
              label: "Psychosocial Assessment",
              type: "textarea",
            },
            {
              id: "functional_assessment",
              label: "Functional Assessment",
              type: "textarea",
            },
            {
              id: "safety_assessment",
              label: "Safety Assessment",
              type: "textarea",
            },
          ],
        },
        {
          name: "Plan of Care",
          fields: [
            {
              id: "nursing_diagnosis",
              label: "Nursing Diagnosis",
              type: "textarea",
            },
            {
              id: "goals",
              label: "Goals",
              type: "textarea",
            },
            {
              id: "interventions",
              label: "Interventions",
              type: "textarea",
            },
            {
              id: "evaluation",
              label: "Evaluation",
              type: "textarea",
            },
          ],
        },
        {
          name: "Orders",
          fields: [
            {
              id: "physician_orders",
              label: "Physician Orders",
              type: "textarea",
            },
            {
              id: "nursing_orders",
              label: "Nursing Orders",
              type: "textarea",
            },
          ],
        },
      ],
    },
  ],
};

