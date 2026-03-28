import Array "mo:core/Array";
import Text "mo:core/Text";
import Iter "mo:core/Iter";

actor {
  type Project = {
    title : Text;
    category : Text;
    year : Nat;
  };

  type Service = {
    name : Text;
    description : Text;
  };

  let allProjects = [
    {
      title = "Brand Identity for Modern Tech";
      category = "Branding";
      year = 2021;
    },
    {
      title = "E-Commerce Website";
      category = "Web Design";
      year = 2022;
    },
    {
      title = "Product Launch Campaign";
      category = "Marketing";
      year = 2023;
    },
  ];

  let allServices = [
    {
      name = "Branding";
      description = "Complete brand identity design services.";
    },
    {
      name = "Web Design";
      description = "Responsive and modern website design.";
    },
    {
      name = "Marketing Strategy";
      description = "Effective digital marketing solutions.";
    },
  ];

  public query ({ caller }) func getStudioInfo() : async {
    name : Text;
    tagline : Text;
  } {
    {
      name = "Creative Spark Studio";
      tagline = "Igniting Ideas, Crafting Excellence";
    };
  };

  public query ({ caller }) func getAllProjects() : async [Project] {
    allProjects.values().toArray();
  };

  public query ({ caller }) func getAllServices() : async [Service] {
    allServices.values().toArray();
  };
};
