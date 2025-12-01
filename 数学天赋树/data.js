const knowledgeData = {
    nodes: [
        // --- Root ---
        { id: "root", label: "Math Competition (AoPS)", group: "root", level: 0 },

        // --- Algebra (代数) ---
        { id: "alg_root", label: "Algebra (代数)", group: "algebra", level: 1 },
        { id: "alg_basics", label: "Basics & Arithmetic", group: "algebra", level: 2 },
        { id: "alg_eq_ineq", label: "Linear Eq & Inequalities", group: "algebra", level: 2 },
        { id: "alg_ratios", label: "Ratios & Percents", group: "algebra", level: 2 },
        { id: "alg_quadratics", label: "Quadratics", group: "algebra", level: 3 },
        { id: "alg_polynomials", label: "Polynomials", group: "algebra", level: 3 },
        { id: "alg_functions", label: "Functions", group: "algebra", level: 3 },
        { id: "alg_complex", label: "Complex Numbers", group: "algebra", level: 4 },
        { id: "alg_log_exp", label: "Logarithms & Exponents", group: "algebra", level: 4 },
        { id: "alg_seq_ser", label: "Sequences & Series", group: "algebra", level: 4 },
        { id: "alg_ineq_adv", label: "Advanced Inequalities", group: "algebra", level: 5 },
        { id: "alg_func_eq", label: "Functional Equations", group: "algebra", level: 5 },

        // --- Geometry (几何) ---
        { id: "geo_root", label: "Geometry (几何)", group: "geometry", level: 1 },
        { id: "geo_angles", label: "Angles & Lines", group: "geometry", level: 2 },
        { id: "geo_triangles", label: "Triangles", group: "geometry", level: 2 },
        { id: "geo_quads", label: "Quadrilaterals", group: "geometry", level: 2 },
        { id: "geo_circles", label: "Circles", group: "geometry", level: 3 },
        { id: "geo_area", label: "Area & Perimeter", group: "geometry", level: 3 },
        { id: "geo_3d", label: "3D Geometry", group: "geometry", level: 3 },
        { id: "geo_coord", label: "Coordinate Geometry", group: "geometry", level: 4 },
        { id: "geo_trig", label: "Trigonometry", group: "geometry", level: 4 },
        { id: "geo_transform", label: "Transformations", group: "geometry", level: 4 },
        { id: "geo_vectors", label: "Vectors", group: "geometry", level: 5 },
        { id: "geo_inversion", label: "Inversion", group: "geometry", level: 5 },

        // --- Number Theory (数论) ---
        { id: "nt_root", label: "Number Theory (数论)", group: "number_theory", level: 1 },
        { id: "nt_divisibility", label: "Divisibility & Primes", group: "number_theory", level: 2 },
        { id: "nt_gcd_lcm", label: "GCD & LCM", group: "number_theory", level: 2 },
        { id: "nt_modular", label: "Modular Arithmetic", group: "number_theory", level: 3 },
        { id: "nt_bases", label: "Number Bases", group: "number_theory", level: 3 },
        { id: "nt_diophantine", label: "Diophantine Equations", group: "number_theory", level: 4 },
        { id: "nt_functions", label: "Arithmetic Functions", group: "number_theory", level: 4 },
        { id: "nt_orders", label: "Orders & Primitive Roots", group: "number_theory", level: 5 },
        { id: "nt_quadratic", label: "Quadratic Residues", group: "number_theory", level: 5 },

        // --- Combinatorics (组合) ---
        { id: "comb_root", label: "Combinatorics (组合)", group: "combinatorics", level: 1 },
        { id: "comb_counting", label: "Basic Counting", group: "combinatorics", level: 2 },
        { id: "comb_perm_comb", label: "Permutations & Combinations", group: "combinatorics", level: 2 },
        { id: "comb_prob", label: "Probability", group: "combinatorics", level: 3 },
        { id: "comb_pigeon", label: "Pigeonhole Principle", group: "combinatorics", level: 3 },
        { id: "comb_inclusion", label: "Inclusion-Exclusion", group: "combinatorics", level: 3 },
        { id: "comb_recursion", label: "Recursion", group: "combinatorics", level: 4 },
        { id: "comb_gen_func", label: "Generating Functions", group: "combinatorics", level: 5 },
        { id: "comb_graph", label: "Graph Theory", group: "combinatorics", level: 5 }
    ],
    links: [
        // Roots
        { source: "root", target: "alg_root" },
        { source: "root", target: "geo_root" },
        { source: "root", target: "nt_root" },
        { source: "root", target: "comb_root" },

        // Algebra Flow
        { source: "alg_root", target: "alg_basics" },
        { source: "alg_basics", target: "alg_eq_ineq" },
        { source: "alg_basics", target: "alg_ratios" },
        { source: "alg_eq_ineq", target: "alg_quadratics" },
        { source: "alg_eq_ineq", target: "alg_polynomials" },
        { source: "alg_quadratics", target: "alg_functions" },
        { source: "alg_polynomials", target: "alg_complex" },
        { source: "alg_functions", target: "alg_log_exp" },
        { source: "alg_functions", target: "alg_seq_ser" },
        { source: "alg_ineq_adv", target: "alg_func_eq" }, // Advanced
        { source: "alg_seq_ser", target: "alg_ineq_adv" },

        // Geometry Flow
        { source: "geo_root", target: "geo_angles" },
        { source: "geo_angles", target: "geo_triangles" },
        { source: "geo_angles", target: "geo_quads" },
        { source: "geo_triangles", target: "geo_circles" },
        { source: "geo_triangles", target: "geo_area" },
        { source: "geo_triangles", target: "geo_trig" },
        { source: "geo_area", target: "geo_3d" },
        { source: "geo_coord", target: "geo_vectors" },
        { source: "geo_circles", target: "geo_inversion" },
        { source: "geo_transform", target: "geo_vectors" },

        // Number Theory Flow
        { source: "nt_root", target: "nt_divisibility" },
        { source: "nt_divisibility", target: "nt_gcd_lcm" },
        { source: "nt_gcd_lcm", target: "nt_modular" },
        { source: "nt_modular", target: "nt_bases" },
        { source: "nt_modular", target: "nt_diophantine" },
        { source: "nt_diophantine", target: "nt_functions" },
        { source: "nt_functions", target: "nt_orders" },
        { source: "nt_orders", target: "nt_quadratic" },

        // Combinatorics Flow
        { source: "comb_root", target: "comb_counting" },
        { source: "comb_counting", target: "comb_perm_comb" },
        { source: "comb_perm_comb", target: "comb_prob" },
        { source: "comb_perm_comb", target: "comb_pigeon" },
        { source: "comb_perm_comb", target: "comb_inclusion" },
        { source: "comb_inclusion", target: "comb_recursion" },
        { source: "comb_recursion", target: "comb_gen_func" },
        { source: "comb_pigeon", target: "comb_graph" },

        // Cross-Topic Connections (The "Web")
        { source: "alg_seq_ser", target: "nt_functions" }, // Series often used in NT
        { source: "comb_perm_comb", target: "alg_polynomials" }, // Binomial theorem
        { source: "geo_coord", target: "alg_functions" }, // Analytic geometry
        { source: "geo_trig", target: "alg_complex" }, // De Moivre's
        { source: "nt_modular", target: "comb_counting" }, // Burnside's Lemma etc
        { source: "alg_polynomials", target: "nt_root" } // Integer polynomials
    ]
};
