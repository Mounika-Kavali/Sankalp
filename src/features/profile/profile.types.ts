export interface StringKeyValue {
  [key: string]: string;
}

export interface PersonalDetailsDisplay extends StringKeyValue {
  "FIRST NAME": string;
  "LAST NAME": string;
  "DISPLAY NAME": string;
  "BLOOD GROUP": string;
  GENDER: string;
  "DATE OF BIRTH": string;
  "MARITAL STATUS": string;
}

export interface ContactDetailsDisplay extends StringKeyValue {
  "ALTERNATE CONTACT NUMBER": string;
  "CONTACT NUMBER": string;
  ADDRESS: string;
}

export interface DetailsComponentProps {
  detailsHeader: string;
  detailsObject: StringKeyValue;
}
